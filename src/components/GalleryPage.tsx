import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';
import {
  GALLERY_ITEMS,
  type GalleryItem,
} from '../data/gallery';
import { ProductImage } from './ProductImage';

interface GalleryPageProps {
  onBackHome: () => void;
}

export function GalleryPage({ onBackHome }: GalleryPageProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems = GALLERY_ITEMS;

  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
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
  }, [selectedIndex, filteredItems.length]);

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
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

        {/* Page Header & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#428d88] uppercase">
              GALERY STUDIO
            </p>
            <h1
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121212]"
              style={{ textWrap: 'balance' }}
            >
              Galery Produksi &amp; Dokumentasi
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Filter foto galery"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl border border-slate-200 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={true}
              onClick={() => setSelectedIndex(null)}
              className="px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer bg-[#121212] text-white"
            >
              Semua
            </button>
          </div>
        </div>

        {/* Elongated Vertical Photo Grid (No text/descriptions inside cards) */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Lihat foto ${item.title}`}
              className="group relative aspect-[9/16] w-full bg-slate-100 border border-slate-200 rounded-2xl overflow-hidden cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#428d88]"
            >
              <ProductImage
                src={item.image}
                alt={item.imageAlt}
                title={item.title}
                priority={idx < 4}
                className="transition-transform duration-300 group-hover:scale-[1.03]"
              />

              <span
                aria-hidden="true"
                className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 text-white bg-[#121212]/75 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              >
                <Maximize2 className="w-4 h-4" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal (Photo-focused, uncropped) */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121212]/75 backdrop-blur-xs"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-slate-200">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-500 tabular-nums">
                <span id="gallery-lightbox-title" className="font-sans font-semibold text-[#121212]">
                  {selectedItem.title}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {(selectedIndex ?? 0) + 1} / {filteredItems.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Tutup foto galery"
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:text-[#121212] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Large Photo */}
            <div className="relative h-[68vh] min-h-[360px] bg-slate-100 overflow-hidden">
              <ProductImage
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                title={selectedItem.title}
                fit="contain"
                priority
              />

              {filteredItems.length > 1 && (
                <>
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
                </>
              )}
            </div>

            {/* Minimal Bottom Action */}
            <div className="px-5 sm:px-6 py-4 border-t border-slate-200 flex items-center justify-between gap-4">
              <span className="text-xs font-mono text-[#428d88]">
                {selectedItem.category}
              </span>

              <a
                href={buildWhatsAppUrl(
                  `Halo percetakan-merchandise, saya tertarik memesan produk seperti pada galery: *${selectedItem.title}*.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                Pesan Produk Serupa
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
