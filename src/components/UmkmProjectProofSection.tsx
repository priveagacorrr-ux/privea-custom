import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';
import {
  UMKM_PROJECT_PROOFS,
  type UmkmProjectProofItem,
} from '../data/umkmProjects';
import { ProductImage } from './ProductImage';

export function UmkmProjectProofSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem: UmkmProjectProofItem | null =
    selectedIndex !== null ? UMKM_PROJECT_PROOFS[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % UMKM_PROJECT_PROOFS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + UMKM_PROJECT_PROOFS.length) % UMKM_PROJECT_PROOFS.length
        );
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex]);

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + UMKM_PROJECT_PROOFS.length) % UMKM_PROJECT_PROOFS.length
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % UMKM_PROJECT_PROOFS.length
    );
  };

  return (
    <section
      id="bukti-nyata-projek-umkm"
      className="py-16 sm:py-20 bg-[#fcfdfd] border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#428d88] uppercase">
              Portofolio Produksi UMKM
            </p>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#121212]"
                style={{ textWrap: 'balance' }}
              >
                Bukti Nyata
              </h2>
              <span className="text-xs sm:text-sm font-medium text-slate-500">
                Proyek UMKM
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 tabular-nums shrink-0">
            01 Logo · 02 Kemasan · 03 Stiker
          </p>
        </div>

        {/* 3-Column Horizontal Row: 1. Logo | 2. Kemasan | 3. Stiker */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {UMKM_PROJECT_PROOFS.map((item, idx) => (
            <article
              key={item.id}
              className="group flex flex-col bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Lihat foto ${item.title}`}
                className="relative aspect-[4/3] w-full rounded-xl bg-slate-100 border border-slate-200 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#428d88]"
              >
                <ProductImage
                  src={item.image}
                  alt={item.imageAlt}
                  title={item.title}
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

              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#121212] tracking-tight">
                  {item.title}
                </h3>
                <span className="font-mono text-xs font-semibold text-[#428d88] tabular-nums shrink-0">
                  {item.orderNumber} / 03
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Uncropped Lightbox Preview Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="umkm-proof-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121212]/75 backdrop-blur-xs"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-500 tabular-nums">
                <span
                  id="umkm-proof-modal-title"
                  className="font-sans text-sm font-semibold text-[#121212]"
                >
                  {selectedItem.title}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {(selectedIndex ?? 0) + 1} / {UMKM_PROJECT_PROOFS.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Tutup pratinjau projek UMKM"
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:text-[#121212] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Large Photo */}
            <div className="relative h-[62vh] min-h-[320px] bg-slate-100 overflow-hidden">
              <ProductImage
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                title={selectedItem.title}
                fit="contain"
                priority
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Foto sebelumnya"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/90 hover:bg-white text-[#121212] border border-slate-200 shadow-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Foto berikutnya"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/90 hover:bg-white text-[#121212] border border-slate-200 shadow-sm transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Bar */}
            <div className="px-5 sm:px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-sm text-slate-600">
                {selectedItem.subtitle}
              </span>

              <a
                href={buildWhatsAppUrl(
                  `Halo privea custom, saya tertarik konsultasi projek UMKM untuk *${selectedItem.title}*.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                Konsultasi Projek UMKM
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
