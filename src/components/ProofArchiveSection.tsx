import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  Download,
  Eye,
  Maximize2,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { DEFAULT_PROOF_PHOTOS } from '../data/proofs';
import {
  deleteProofItem,
  loadAllProofItems,
  saveProofItem,
  type ProofCategory,
  type StoredProofItem,
} from '../utils/proofStorage';
import { ProductImage } from './ProductImage';

interface ProofSlotConfig {
  category: ProofCategory;
  code: string;
  title: string;
}

interface DisplayProofEntry {
  id: string;
  category: ProofCategory;
  title: string;
  src: string;
  alt: string;
  downloadName: string;
  isDefault: boolean;
  storedItem?: StoredProofItem;
}

const PROOF_SLOTS: ProofSlotConfig[] = [
  {
    category: 'logo',
    code: '01 · LOGO',
    title: 'Logo',
  },
  {
    category: 'kemasan',
    code: '02 · KEMASAN',
    title: 'Kemasan',
  },
  {
    category: 'stiker',
    code: '03 · STIKER',
    title: 'Stiker',
  },
];

const ACCEPTED_PROOF_TYPES = '.png,.jpg,.jpeg,image/png,image/jpeg';

function isPngOrJpgFile(file: { name: string; type: string }): boolean {
  const lowerType = file.type.toLowerCase();
  return (
    lowerType === 'image/png' ||
    lowerType === 'image/x-png' ||
    lowerType === 'image/jpeg' ||
    lowerType === 'image/pjpeg' ||
    lowerType === 'image/jpg' ||
    /\.(png|jpe?g)$/i.test(file.name)
  );
}

export function ProofArchiveSection() {
  const [customByCategory, setCustomByCategory] = useState<
    Partial<Record<ProofCategory, StoredProofItem>>
  >({});
  const [customUrls, setCustomUrls] = useState<
    Partial<Record<ProofCategory, string>>
  >({});
  const [previewEntry, setPreviewEntry] = useState<DisplayProofEntry | null>(null);
  const fileInputRefs = useRef<Record<ProofCategory, HTMLInputElement | null>>({
    logo: null,
    kemasan: null,
    stiker: null,
  });

  useEffect(() => {
    let active = true;
    loadAllProofItems().then(async (loaded) => {
      if (!active) return;

      const validItems = loaded.filter((item) =>
        isPngOrJpgFile({ name: item.fileName, type: item.fileType })
      );
      const nextMap: Partial<Record<ProofCategory, StoredProofItem>> = {};
      for (const item of validItems) {
        nextMap[item.category] = item;
      }

      const activeIds = new Set(
        Object.values(nextMap)
          .filter((item): item is StoredProofItem => Boolean(item))
          .map((item) => item.id)
      );
      for (const item of loaded) {
        if (!activeIds.has(item.id)) {
          await deleteProofItem(item.id).catch(() => {});
        }
      }

      if (active) {
        setCustomByCategory(nextMap);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const nextUrls: Partial<Record<ProofCategory, string>> = {};
    for (const slot of PROOF_SLOTS) {
      const item = customByCategory[slot.category];
      if (item) {
        nextUrls[slot.category] = URL.createObjectURL(item.blob);
      }
    }
    setCustomUrls(nextUrls);

    return () => {
      for (const url of Object.values(nextUrls)) {
        if (url) {
          URL.revokeObjectURL(url);
        }
      }
    };
  }, [customByCategory]);

  useEffect(() => {
    if (!previewEntry) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewEntry(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewEntry]);

  const entryByCategory = useMemo(() => {
    const map = {} as Record<ProofCategory, DisplayProofEntry>;
    for (const slot of PROOF_SLOTS) {
      const customItem = customByCategory[slot.category];
      const customUrl = customUrls[slot.category];
      const def = DEFAULT_PROOF_PHOTOS[slot.category];

      if (customItem && customUrl) {
        map[slot.category] = {
          id: customItem.id,
          category: slot.category,
          title: slot.title,
          src: customUrl,
          alt: customItem.fileName,
          downloadName: customItem.fileName,
          isDefault: false,
          storedItem: customItem,
        };
      } else {
        map[slot.category] = {
          id: def.id,
          category: slot.category,
          title: def.title,
          src: def.image,
          alt: def.imageAlt,
          downloadName: def.downloadName,
          isDefault: true,
        };
      }
    }
    return map;
  }, [customByCategory, customUrls]);

  const handleTriggerUpload = (category: ProofCategory) => {
    fileInputRefs.current[category]?.click();
  };

  const handleFileChange = async (
    category: ProofCategory,
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = Array.from(event.target.files ?? []).find((f) =>
      isPngOrJpgFile(f)
    );
    event.target.value = '';
    if (!file) return;

    const previous = customByCategory[category];
    const normalizedType =
      file.type.toLowerCase() === 'image/png' ||
      file.type.toLowerCase() === 'image/x-png' ||
      /\.png$/i.test(file.name)
        ? 'image/png'
        : 'image/jpeg';

    const record: StoredProofItem = {
      id: `${category}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      category,
      fileName: file.name,
      fileType: normalizedType,
      fileSize: file.size,
      createdAt: Date.now(),
      blob: file,
    };

    try {
      if (previous) {
        await deleteProofItem(previous.id).catch(() => {});
      }
      await saveProofItem(record);
      setCustomByCategory((prev) => ({
        ...prev,
        [category]: record,
      }));
    } catch {
      // IndexedDB unavailable
    }
  };

  const handleDeleteProof = async (entry: DisplayProofEntry) => {
    if (entry.isDefault || !entry.storedItem) return;

    const itemId = entry.storedItem.id;
    const category = entry.category;

    try {
      await deleteProofItem(itemId);
      setCustomByCategory((prev) => {
        const next = { ...prev };
        delete next[category];
        return next;
      });
      if (previewEntry?.id === entry.id) {
        setPreviewEntry(null);
      }
    } catch {
      // IndexedDB unavailable
    }
  };

  const handleDownloadProof = (entry: DisplayProofEntry) => {
    const link = document.createElement('a');
    link.href = entry.src;
    link.download = entry.downloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="bukti-nyata" className="py-16 sm:py-20 bg-[#fcfdfd]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#428d88] uppercase">
              ARSIP BUKTI NYATA
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#121212]"
              style={{ textWrap: 'balance' }}
            >
              Bukti Nyata Logo, Kemasan &amp; Stiker
            </h2>
          </div>

          <span className="font-mono text-xs font-medium text-slate-500 tabular-nums shrink-0">
            Format: PNG / JPG
          </span>
        </div>

        {/* 3-Column Horizontal Row: Logo | Kemasan | Stiker */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PROOF_SLOTS.map((slot) => {
            const activeEntry = entryByCategory[slot.category];

            return (
              <article
                key={slot.category}
                className="flex flex-col justify-between bg-white border border-slate-200 rounded-2xl p-6"
              >
                <div>
                  <input
                    ref={(el) => {
                      fileInputRefs.current[slot.category] = el;
                    }}
                    type="file"
                    accept={ACCEPTED_PROOF_TYPES}
                    onChange={(event) => handleFileChange(slot.category, event)}
                    className="hidden"
                    aria-label={`Unggah foto PNG atau JPG untuk ${slot.title}`}
                  />

                  {/* Metadata Line */}
                  <div className="flex items-center justify-between gap-3 text-xs font-mono tabular-nums">
                    <span className="font-semibold text-[#428d88]">{slot.code}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-bold text-[#121212] tracking-tight">
                    {slot.title}
                  </h3>

                  {/* Always-Visible Visual Proof Frame (PNG/JPG) */}
                  <div className="mt-4">
                    <div className="relative aspect-[4/3] w-full rounded-xl bg-slate-100 border border-slate-200 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setPreviewEntry(activeEntry)}
                        aria-label={`Perbesar foto ${slot.title}`}
                        className="group block w-full h-full cursor-pointer"
                      >
                        <ProductImage
                          src={activeEntry.src}
                          alt={activeEntry.alt}
                          title={slot.title}
                          priority
                          className="transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#121212]/75 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Maximize2 className="w-4 h-4" />
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Card Bottom Action Bar */}
                <div className="mt-5 pt-4 border-t border-slate-200 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewEntry(activeEntry)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Lihat
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTriggerUpload(slot.category)}
                    aria-label={`Ganti foto ${slot.title}`}
                    title="Ganti foto (PNG / JPG)"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:text-[#121212] hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
                  >
                    <Upload className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadProof(activeEntry)}
                    aria-label={`Unduh foto ${slot.title}`}
                    title="Unduh foto"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:text-[#121212] hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
                  >
                    <Download className="w-4 h-4" />
                  </button>

                  {!activeEntry.isDefault && (
                    <button
                      type="button"
                      onClick={() => handleDeleteProof(activeEntry)}
                      aria-label={`Kembalikan foto bawaan ${slot.title}`}
                      title="Hapus foto kustom"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:text-red-600 hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Proof Preview Modal (Uncropped PNG/JPG) */}
      {previewEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="proof-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121212]/70 backdrop-blur-xs"
          onClick={() => setPreviewEntry(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
              <div className="flex items-center gap-2 min-w-0 text-xs font-mono text-slate-500 tabular-nums">
                <span
                  id="proof-modal-title"
                  className="font-semibold text-[#428d88] uppercase shrink-0"
                >
                  {previewEntry.title}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setPreviewEntry(null)}
                aria-label="Tutup pratinjau foto"
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:text-[#121212] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Preview Content */}
            <div className="p-5 sm:p-6">
              <div className="h-[62vh] min-h-[320px] bg-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                <ProductImage
                  src={previewEntry.src}
                  alt={previewEntry.alt}
                  title={previewEntry.title}
                  fit="contain"
                  priority
                />
              </div>

              {/* Bottom Bar */}
              <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                {!previewEntry.isDefault ? (
                  <button
                    type="button"
                    onClick={() => handleDeleteProof(previewEntry)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Hapus Foto
                  </button>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={() => handleDownloadProof(previewEntry)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-xl transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Unduh Foto
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
