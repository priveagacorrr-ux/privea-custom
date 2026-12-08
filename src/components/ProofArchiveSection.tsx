import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  Download,
  Eye,
  FileArchive,
  FileText,
  Maximize2,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  deleteProofItem,
  formatProofFileSize,
  loadAllProofItems,
  saveProofItem,
  type ProofCategory,
  type StoredProofItem,
} from '../utils/proofStorage';

interface ProofSlotConfig {
  category: ProofCategory;
  code: string;
  title: string;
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

const ACCEPTED_PROOF_TYPES =
  'image/*,.png,.jpg,.jpeg,.webp,.pdf,.doc,.docx,.zip,application/zip,application/x-zip-compressed,.txt,.md';

function isImageProof(item: StoredProofItem): boolean {
  return (
    item.fileType.startsWith('image/') ||
    /\.(png|jpe?g|webp|gif|svg)$/i.test(item.fileName)
  );
}

function isPdfProof(item: StoredProofItem): boolean {
  return (
    item.fileType === 'application/pdf' ||
    item.fileName.toLowerCase().endsWith('.pdf')
  );
}

function isZipProof(item: StoredProofItem): boolean {
  return (
    item.fileType === 'application/zip' ||
    item.fileType === 'application/x-zip-compressed' ||
    item.fileName.toLowerCase().endsWith('.zip')
  );
}

function isTextProof(item: StoredProofItem): boolean {
  return (
    item.fileType.startsWith('text/') ||
    /\.(txt|md|csv)$/i.test(item.fileName)
  );
}

export function ProofArchiveSection() {
  const [items, setItems] = useState<StoredProofItem[]>([]);
  const [activeIndexByCategory, setActiveIndexByCategory] = useState<
    Record<ProofCategory, number>
  >({
    logo: 0,
    kemasan: 0,
    stiker: 0,
  });
  const [previewItem, setPreviewItem] = useState<StoredProofItem | null>(null);
  const [previewText, setPreviewText] = useState<string | null>(null);
  const fileInputRefs = useRef<Record<ProofCategory, HTMLInputElement | null>>({
    logo: null,
    kemasan: null,
    stiker: null,
  });

  useEffect(() => {
    let active = true;
    loadAllProofItems().then((loaded) => {
      if (active) {
        setItems(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Maintain object URLs for image thumbnails and active modal preview
  const itemUrls = useMemo(() => {
    const map: Record<string, string> = {};
    for (const item of items) {
      if (isImageProof(item) || isPdfProof(item)) {
        map[item.id] = URL.createObjectURL(item.blob);
      }
    }
    return map;
  }, [items]);

  useEffect(() => {
    return () => {
      for (const url of Object.values(itemUrls)) {
        URL.revokeObjectURL(url);
      }
    };
  }, [itemUrls]);

  useEffect(() => {
    if (!previewItem) {
      setPreviewText(null);
      return;
    }

    let cancelled = false;
    if (isTextProof(previewItem)) {
      previewItem.blob.text().then((content) => {
        if (!cancelled) {
          setPreviewText(content);
        }
      });
    } else {
      setPreviewText(null);
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewItem(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelled = true;
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewItem]);

  const groupedByCategory = useMemo(() => {
    const grouped: Record<ProofCategory, StoredProofItem[]> = {
      logo: [],
      kemasan: [],
      stiker: [],
    };
    for (const item of items) {
      if (grouped[item.category]) {
        grouped[item.category].push(item);
      }
    }
    return grouped;
  }, [items]);

  const handleTriggerUpload = (category: ProofCategory) => {
    fileInputRefs.current[category]?.click();
  };

  const handleFileChange = async (
    category: ProofCategory,
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFiles = Array.from(event.target.files ?? []);
    event.target.value = '';
    if (selectedFiles.length === 0) return;

    const existingCount = groupedByCategory[category].length;
    const newRecords: StoredProofItem[] = selectedFiles.map((file, idx) => ({
      id: `${category}-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
      category,
      fileName: file.name,
      fileType: file.type,
      fileSize: file.size,
      createdAt: Date.now() + idx,
      blob: file,
    }));

    try {
      for (const rec of newRecords) {
        await saveProofItem(rec);
      }
      setItems((prev) => [...prev, ...newRecords]);
      setActiveIndexByCategory((prev) => ({
        ...prev,
        [category]: existingCount,
      }));
    } catch {
      // IndexedDB unavailable
    }
  };

  const handleDeleteProof = async (item: StoredProofItem) => {
    try {
      await deleteProofItem(item.id);
      setItems((prev) => {
        const remaining = prev.filter((entry) => entry.id !== item.id);
        const categoryCount = remaining.filter(
          (entry) => entry.category === item.category
        ).length;
        setActiveIndexByCategory((idxMap) => ({
          ...idxMap,
          [item.category]: Math.max(
            0,
            Math.min(idxMap[item.category] ?? 0, categoryCount - 1)
          ),
        }));
        return remaining;
      });
      if (previewItem?.id === item.id) {
        setPreviewItem(null);
      }
    } catch {
      // IndexedDB unavailable
    }
  };

  const handleDownloadProof = (item: StoredProofItem) => {
    const url = URL.createObjectURL(item.blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = item.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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
            Format: Foto, PDF, Word, atau ZIP
          </span>
        </div>

        {/* 3-Column Horizontal Row: Logo | Kemasan | Stiker */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PROOF_SLOTS.map((slot) => {
            const categoryItems = groupedByCategory[slot.category];
            const safeIdx = Math.min(
              activeIndexByCategory[slot.category] ?? 0,
              Math.max(0, categoryItems.length - 1)
            );
            const activeItem = categoryItems[safeIdx] ?? null;
            const activeThumbUrl = activeItem ? itemUrls[activeItem.id] : undefined;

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
                    multiple
                    accept={ACCEPTED_PROOF_TYPES}
                    onChange={(event) => handleFileChange(slot.category, event)}
                    className="hidden"
                    aria-label={`Masukkan foto atau dokumen untuk ${slot.title}`}
                  />

                  {/* Metadata Line */}
                  <div className="flex items-center justify-between gap-3 text-xs font-mono tabular-nums">
                    <span className="font-semibold text-[#428d88]">{slot.code}</span>
                    {categoryItems.length > 0 && (
                      <span className="text-slate-500">
                        {categoryItems.length} file
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-bold text-[#121212] tracking-tight">
                    {slot.title}
                  </h3>

                  {/* Visual Proof Frame (Photo or Document) */}
                  <div className="mt-4">
                    {activeItem ? (
                      <div className="relative aspect-[4/3] w-full rounded-xl bg-slate-100 border border-slate-200 overflow-hidden">
                        {isImageProof(activeItem) && activeThumbUrl ? (
                          <button
                            type="button"
                            onClick={() => setPreviewItem(activeItem)}
                            aria-label={`Perbesar foto ${activeItem.fileName}`}
                            className="group block w-full h-full cursor-pointer"
                          >
                            <img
                              src={activeThumbUrl}
                              alt={activeItem.fileName}
                              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute bottom-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#121212]/75 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Maximize2 className="w-4 h-4" />
                            </span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPreviewItem(activeItem)}
                            aria-label={`Buka dokumen ${activeItem.fileName}`}
                            className="flex flex-col items-center justify-center w-full h-full p-5 text-center hover:bg-slate-50 transition-colors cursor-pointer"
                          >
                            {isZipProof(activeItem) ? (
                              <FileArchive
                                className="w-9 h-9 text-[#428d88]"
                                strokeWidth={1.6}
                              />
                            ) : (
                              <FileText
                                className="w-9 h-9 text-[#428d88]"
                                strokeWidth={1.6}
                              />
                            )}
                            <span className="mt-3 text-xs font-semibold text-[#121212] line-clamp-2 break-all">
                              {activeItem.fileName}
                            </span>
                            <span className="mt-1 font-mono text-[11px] text-slate-500 tabular-nums">
                              {formatProofFileSize(activeItem.fileSize)}
                            </span>
                          </button>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleTriggerUpload(slot.category)}
                        className="aspect-[4/3] w-full flex flex-col items-center justify-center gap-2.5 p-5 rounded-xl bg-slate-50 hover:bg-[#428d88]/5 border border-dashed border-[#428d88]/50 hover:border-[#428d88] text-center transition-colors cursor-pointer"
                      >
                        <Upload className="w-6 h-6 text-[#428d88]" strokeWidth={1.75} />
                        <span className="text-xs font-semibold text-[#121212]">
                          Masukkan Foto / Dokumen
                        </span>
                        <span className="font-mono text-[11px] text-slate-500">
                          PNG, JPG, PDF, DOCX, ZIP
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Multi-file Switcher */}
                  {categoryItems.length > 1 && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {categoryItems.map((entry, idx) => (
                        <button
                          key={entry.id}
                          type="button"
                          onClick={() =>
                            setActiveIndexByCategory((prev) => ({
                              ...prev,
                              [slot.category]: idx,
                            }))
                          }
                          className={`px-2.5 py-1 text-[11px] font-mono rounded-lg border transition-colors cursor-pointer ${
                            idx === safeIdx
                              ? 'bg-[#121212] text-white border-[#121212]'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          #{idx + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Bottom Action Bar */}
                <div className="mt-5 pt-4 border-t border-slate-200 flex items-center gap-2">
                  {activeItem ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setPreviewItem(activeItem)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Lihat
                      </button>

                      <button
                        type="button"
                        onClick={() => handleTriggerUpload(slot.category)}
                        aria-label={`Tambah file ke ${slot.title}`}
                        title="Tambah foto atau dokumen"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:text-[#121212] hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDownloadProof(activeItem)}
                        aria-label={`Unduh ${activeItem.fileName}`}
                        title="Unduh file"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:text-[#121212] hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
                      >
                        <Download className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteProof(activeItem)}
                        aria-label={`Hapus ${activeItem.fileName}`}
                        title="Hapus bukti ini"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:text-red-600 hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleTriggerUpload(slot.category)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Masukkan Foto / Dokumen
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Proof Preview Modal (Photo & Document) */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="proof-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121212]/70 backdrop-blur-xs"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
              <div className="flex items-center gap-2 min-w-0 text-xs font-mono text-slate-500 tabular-nums">
                <span className="font-semibold text-[#428d88] uppercase shrink-0">
                  {previewItem.category}
                </span>
                <span aria-hidden="true">·</span>
                <span
                  id="proof-modal-title"
                  className="font-sans font-semibold text-[#121212] truncate"
                >
                  {previewItem.fileName}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Tutup pratinjau bukti"
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:text-[#121212] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Preview Content */}
            <div className="p-5 sm:p-6">
              {isImageProof(previewItem) && itemUrls[previewItem.id] ? (
                <div className="flex items-center justify-center bg-slate-100 border border-slate-200 rounded-xl overflow-hidden max-h-[68vh] p-2">
                  <img
                    src={itemUrls[previewItem.id]}
                    alt={previewItem.fileName}
                    className="max-h-[64vh] w-auto object-contain"
                  />
                </div>
              ) : isPdfProof(previewItem) && itemUrls[previewItem.id] ? (
                <iframe
                  src={itemUrls[previewItem.id]}
                  title={previewItem.fileName}
                  className="w-full h-[65vh] min-h-[380px] rounded-xl border border-slate-200 bg-slate-50"
                />
              ) : isTextProof(previewItem) && previewText !== null ? (
                <pre className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-mono text-slate-700 whitespace-pre-wrap leading-relaxed max-h-[62vh] overflow-y-auto">
                  {previewText}
                </pre>
              ) : (
                <div className="p-8 text-center rounded-xl bg-slate-50 border border-slate-200">
                  {isZipProof(previewItem) ? (
                    <FileArchive
                      className="w-10 h-10 text-[#428d88] mx-auto"
                      strokeWidth={1.5}
                    />
                  ) : (
                    <FileText
                      className="w-10 h-10 text-[#428d88] mx-auto"
                      strokeWidth={1.5}
                    />
                  )}
                  <p className="mt-3 text-sm font-semibold text-[#121212]">
                    {previewItem.fileName}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                    {formatProofFileSize(previewItem.fileSize)}
                  </p>
                </div>
              )}

              {/* Bottom Bar */}
              <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleDeleteProof(previewItem)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Hapus Bukti
                </button>

                <button
                  type="button"
                  onClick={() => handleDownloadProof(previewItem)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-xl transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Unduh File
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
