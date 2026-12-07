import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileArchive,
  FileCheck2,
  FileText,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';
import {
  BRIEF_DOCUMENTS,
  formatBriefAsText,
  type BriefDocument,
} from '../data/brief';
import {
  deleteStoredBriefFile,
  formatFileSize,
  loadAllStoredBriefFiles,
  saveStoredBriefFile,
  type StoredBriefFile,
} from '../utils/briefStorage';

interface BriefPageProps {
  onBackHome: () => void;
}

type ModalTab = 'file' | 'template';

const ACCEPTED_FILE_TYPES =
  '.pdf,.doc,.docx,.zip,application/zip,application/x-zip-compressed,.txt,.md,.png,.jpg,.jpeg,.webp';

function isPdfFile(file: StoredBriefFile): boolean {
  return (
    file.fileType === 'application/pdf' ||
    file.fileName.toLowerCase().endsWith('.pdf')
  );
}

function isImageFile(file: StoredBriefFile): boolean {
  return (
    file.fileType.startsWith('image/') ||
    /\.(png|jpe?g|webp|gif)$/i.test(file.fileName)
  );
}

function isTextFile(file: StoredBriefFile): boolean {
  return (
    file.fileType.startsWith('text/') ||
    /\.(txt|md|csv)$/i.test(file.fileName)
  );
}

function isZipFile(file: StoredBriefFile): boolean {
  return (
    file.fileType === 'application/zip' ||
    file.fileType === 'application/x-zip-compressed' ||
    file.fileName.toLowerCase().endsWith('.zip')
  );
}

export function BriefPage({ onBackHome }: BriefPageProps) {
  const [selectedDoc, setSelectedDoc] = useState<BriefDocument | null>(null);
  const [modalTab, setModalTab] = useState<ModalTab>('template');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [storedFiles, setStoredFiles] = useState<Record<string, StoredBriefFile>>({});
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [textPreview, setTextPreview] = useState<string | null>(null);
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    let active = true;
    loadAllStoredBriefFiles().then((files) => {
      if (active) {
        setStoredFiles(files);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const activeStoredFile: StoredBriefFile | null = selectedDoc
    ? storedFiles[selectedDoc.id] ?? null
    : null;

  useEffect(() => {
    if (!selectedDoc) {
      setPreviewUrl(null);
      setTextPreview(null);
      return;
    }

    const file = storedFiles[selectedDoc.id];
    if (!file) {
      setPreviewUrl(null);
      setTextPreview(null);
      return;
    }

    const url = URL.createObjectURL(file.blob);
    setPreviewUrl(url);

    let cancelled = false;
    if (isTextFile(file)) {
      file.blob.text().then((content) => {
        if (!cancelled) {
          setTextPreview(content);
        }
      });
    } else {
      setTextPreview(null);
    }

    return () => {
      cancelled = true;
      URL.revokeObjectURL(url);
    };
  }, [selectedDoc, storedFiles]);

  useEffect(() => {
    if (!selectedDoc) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedDoc(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedDoc]);

  const handleOpenDocumentModal = (doc: BriefDocument) => {
    setSelectedDoc(doc);
    setModalTab(storedFiles[doc.id] ? 'file' : 'template');
  };

  const handleTriggerFileInput = (briefId: string) => {
    fileInputRefs.current[briefId]?.click();
  };

  const handleFileChange = async (
    briefId: string,
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const record: StoredBriefFile = {
      briefId,
      fileName: file.name,
      fileType: file.type,
      fileSize: file.size,
      updatedAt: Date.now(),
      blob: file,
    };

    try {
      await saveStoredBriefFile(record);
      setStoredFiles((prev) => ({
        ...prev,
        [briefId]: record,
      }));
      if (selectedDoc?.id === briefId) {
        setModalTab('file');
      }
    } catch {
      // Storage unavailable
    }
  };

  const handleRemoveFile = async (briefId: string) => {
    try {
      await deleteStoredBriefFile(briefId);
      setStoredFiles((prev) => {
        const next = { ...prev };
        delete next[briefId];
        return next;
      });
      if (selectedDoc?.id === briefId) {
        setModalTab('template');
      }
    } catch {
      // Storage unavailable
    }
  };

  const handleCopyBrief = async (doc: BriefDocument) => {
    try {
      await navigator.clipboard.writeText(formatBriefAsText(doc));
      setCopiedId(doc.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === doc.id ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const handleDownloadTemplate = (doc: BriefDocument) => {
    const content = formatBriefAsText(doc);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${doc.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadAttachedFile = (file: StoredBriefFile) => {
    const url = URL.createObjectURL(file.blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="py-10 sm:py-14 lg:py-16 bg-[#fcfdfd] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Back Navigation */}
        <div className="mb-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 hover:text-[#121212] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#428d88]" />
            Kembali ke Beranda
          </button>
        </div>

        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#428d88] uppercase">
              DOKUMEN BRIEF STUDIO
            </p>
            <h1
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121212]"
              style={{ textWrap: 'balance' }}
            >
              Dokumen Brief Desain &amp; Cetak
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              Pilih dan masukkan dokumen brief kelompok (PDF, Word, ZIP, teks, atau gambar) ke
              masing-masing kategori: Brief Poster, Brief Iklan, dan Brief Stiker.
            </p>
          </div>

          <div className="font-mono text-xs font-medium text-slate-500 tabular-nums shrink-0">
            Total Dokumen: {BRIEF_DOCUMENTS.length}
          </div>
        </div>

        {/* 3 Brief Document Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {BRIEF_DOCUMENTS.map((doc) => {
            const isCopied = copiedId === doc.id;
            const attachedFile = storedFiles[doc.id];

            return (
              <article
                key={doc.id}
                className="flex flex-col justify-between bg-white border border-slate-200 rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <input
                    ref={(el) => {
                      fileInputRefs.current[doc.id] = el;
                    }}
                    type="file"
                    accept={ACCEPTED_FILE_TYPES}
                    onChange={(event) => handleFileChange(doc.id, event)}
                    className="hidden"
                    aria-label={`Unggah dokumen untuk ${doc.title}`}
                  />

                  {/* Unboxed Document Metadata */}
                  <div className="flex items-center justify-between gap-3 text-xs font-mono tabular-nums">
                    <span className="font-semibold text-[#428d88]">{doc.code}</span>
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 text-[#121212] shrink-0">
                      <FileText className="w-5 h-5 text-[#428d88]" strokeWidth={1.75} />
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#121212] tracking-tight">
                      {doc.title}
                    </h2>
                  </div>

                  {/* Attached Document Slot */}
                  <div className="mt-5 pt-4 border-t border-slate-200">
                    {attachedFile ? (
                      <div className="p-3 rounded-xl bg-[#428d88]/8 border border-[#428d88]/30">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2 min-w-0">
                            <FileCheck2 className="w-4 h-4 text-[#428d88] mt-0.5 shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-[#121212] truncate">
                                {attachedFile.fileName}
                              </p>
                              <p className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
                                {formatFileSize(attachedFile.fileSize)}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleRemoveFile(doc.id)}
                            aria-label={`Hapus dokumen ${attachedFile.fileName}`}
                            title="Hapus dokumen terlampir"
                            className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-red-600 hover:bg-white transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleTriggerFileInput(doc.id)}
                          className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#428d88] hover:text-[#121212] transition-colors cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          Ganti Dokumen
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleTriggerFileInput(doc.id)}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-[#428d88] bg-slate-50 hover:bg-[#428d88]/8 border border-dashed border-[#428d88]/50 hover:border-[#428d88] rounded-xl transition-colors cursor-pointer"
                      >
                        <Upload className="w-4 h-4 shrink-0" />
                        <span>Masukkan Dokumen ({doc.title})</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Document Actions */}
                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleOpenDocumentModal(doc)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212]"
                  >
                    Buka Dokumen
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyBrief(doc)}
                    aria-label={`Salin teks ${doc.title}`}
                    title="Salin teks panduan"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-slate-600 hover:text-[#121212] hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
                  >
                    {isCopied ? (
                      <Check className="w-4 h-4 text-[#428d88]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      attachedFile
                        ? handleDownloadAttachedFile(attachedFile)
                        : handleDownloadTemplate(doc)
                    }
                    aria-label={`Unduh ${doc.title}`}
                    title={attachedFile ? 'Unduh dokumen terlampir' : 'Unduh template (.txt)'}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-slate-600 hover:text-[#121212] hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Document Reader & Preview Modal */}
      {selectedDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121212]/60 backdrop-blur-xs"
          onClick={() => setSelectedDoc(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-slate-500 tabular-nums">
                <span className="font-semibold text-[#428d88]">{selectedDoc.code}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedDoc.formatLabel}</span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                aria-label="Tutup dokumen brief"
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:text-[#121212] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Document Body */}
            <div className="p-5 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2
                    id="brief-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-[#121212] tracking-tight"
                  >
                    {selectedDoc.title}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-[#428d88]">
                    {selectedDoc.subtitle}
                  </p>
                </div>

                {/* Switch between Attached File Preview & Studio Brief Outline */}
                {activeStoredFile && (
                  <div
                    role="tablist"
                    aria-label="Tampilan dokumen brief"
                    className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 self-start sm:self-auto"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={modalTab === 'file'}
                      onClick={() => setModalTab('file')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        modalTab === 'file'
                          ? 'bg-[#121212] text-white'
                          : 'text-slate-600 hover:text-[#121212]'
                      }`}
                    >
                      File Terlampir
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={modalTab === 'template'}
                      onClick={() => setModalTab('template')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        modalTab === 'template'
                          ? 'bg-[#121212] text-white'
                          : 'text-slate-600 hover:text-[#121212]'
                      }`}
                    >
                      Panduan Brief
                    </button>
                  </div>
                )}
              </div>

              {modalTab === 'file' && activeStoredFile ? (
                <div className="mt-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-3 min-w-0">
                      <FileCheck2 className="w-5 h-5 text-[#428d88] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#121212] truncate">
                          {activeStoredFile.fileName}
                        </p>
                        <p className="font-mono text-xs text-slate-500 tabular-nums">
                          {formatFileSize(activeStoredFile.fileSize)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleTriggerFileInput(selectedDoc.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#121212] bg-white border border-slate-200 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Upload className="w-3.5 h-3.5 text-[#428d88]" />
                        Ganti File
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(selectedDoc.id)}
                        aria-label="Hapus file terlampir"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-red-600 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Preview Canvas */}
                  <div className="mt-4">
                    {isPdfFile(activeStoredFile) && previewUrl ? (
                      <iframe
                        src={previewUrl}
                        title={activeStoredFile.fileName}
                        className="w-full h-[60vh] min-h-[380px] rounded-xl border border-slate-200 bg-slate-50"
                      />
                    ) : isImageFile(activeStoredFile) && previewUrl ? (
                      <div className="flex items-center justify-center bg-slate-100 border border-slate-200 rounded-xl overflow-hidden max-h-[60vh] p-2">
                        <img
                          src={previewUrl}
                          alt={activeStoredFile.fileName}
                          className="max-h-[56vh] w-auto object-contain"
                        />
                      </div>
                    ) : isTextFile(activeStoredFile) && textPreview !== null ? (
                      <pre className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-mono text-slate-700 whitespace-pre-wrap leading-relaxed max-h-[58vh] overflow-y-auto">
                        {textPreview}
                      </pre>
                    ) : isZipFile(activeStoredFile) ? (
                      <div className="p-8 text-center rounded-xl bg-slate-50 border border-slate-200">
                        <FileArchive className="w-10 h-10 text-[#428d88] mx-auto" strokeWidth={1.5} />
                        <p className="mt-3 text-sm font-semibold text-[#121212]">
                          {activeStoredFile.fileName}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          File arsip ZIP ({formatFileSize(activeStoredFile.fileSize)}) tersimpan dan siap diunduh.
                        </p>
                        <button
                          type="button"
                          onClick={() => handleDownloadAttachedFile(activeStoredFile)}
                          className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-xl transition-colors cursor-pointer"
                        >
                          <Download className="w-4 h-4" />
                          Unduh File ZIP
                        </button>
                      </div>
                    ) : (
                      <div className="p-8 text-center rounded-xl bg-slate-50 border border-slate-200">
                        <FileText className="w-10 h-10 text-[#428d88] mx-auto" strokeWidth={1.5} />
                        <p className="mt-3 text-sm font-semibold text-[#121212]">
                          {activeStoredFile.fileName}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Pratinjau langsung tidak tersedia untuk format dokumen ini. Gunakan tombol Unduh di bawah untuk membukanya.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {selectedDoc.summary}
                  </p>

                  <div className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
                    {selectedDoc.sections.map((section) => (
                      <div key={section.heading} className="py-5">
                        <h3 className="font-display text-base font-semibold text-[#121212]">
                          {section.heading}
                        </h3>
                        <ul className="mt-3 space-y-2">
                          {section.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1.5 h-1.5 rounded-full bg-[#428d88] shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* Modal Bottom Action Bar */}
              <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleTriggerFileInput(selectedDoc.id)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#428d88] bg-[#428d88]/10 hover:bg-[#428d88]/15 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    {activeStoredFile ? 'Ganti Dokumen' : 'Masukkan Dokumen'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyBrief(selectedDoc)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#121212] bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedId === selectedDoc.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#428d88]" />
                        Teks Disalin
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#428d88]" />
                        Salin Brief
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      activeStoredFile
                        ? handleDownloadAttachedFile(activeStoredFile)
                        : handleDownloadTemplate(selectedDoc)
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#121212] bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5 text-[#428d88]" />
                    {activeStoredFile ? 'Unduh File' : 'Unduh (.txt)'}
                  </button>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Halo percetakan-merchandise, saya ingin konsultasi pesanan berdasarkan dokumen *${selectedDoc.title}* (${selectedDoc.code}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  Konsultasi via WhatsApp
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
