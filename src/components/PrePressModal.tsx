import { useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { PRE_PRESS_RULES } from '../data/catalog';

interface PrePressModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrePressModal({ isOpen, onClose }: PrePressModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="prepress-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121212]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#428d88] uppercase">
              PRE-PRESS GUIDE • STANDAR PERCETAKAN
            </p>
            <h2
              id="prepress-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#121212] tracking-tight"
            >
              Panduan File Siap Cetak
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan file siap cetak"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:text-[#121212] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 5 Technical Rules */}
        <div className="px-6 py-2 divide-y divide-slate-200">
          {PRE_PRESS_RULES.map((rule) => (
            <div key={rule.number} className="py-4 flex items-start gap-4">
              <span className="font-mono text-sm font-bold text-[#428d88] tabular-nums pt-0.5 shrink-0">
                {rule.number}.
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-[#121212]">
                  {rule.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  {rule.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Format Info & Confirm Button */}
        <div className="px-6 py-5 bg-[#f8fafc] border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-mono text-xs font-medium text-slate-700">
            Format file: PDF/X-1a, AI, CDR, TIFF, PNG High-Res
          </p>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212]"
          >
            <CheckCircle2 className="w-4 h-4" />
            Mengerti &amp; Siap Kirim File
          </button>
        </div>
      </div>
    </div>
  );
}
