import { useEffect, useState } from 'react';
import { X, ArrowUpRight, Check } from 'lucide-react';
import { buildWhatsAppUrl, type ProductItem } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const [selectedMaterial, setSelectedMaterial] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedFinishing, setSelectedFinishing] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedMaterial(product.materials[0] ?? '');
      setSelectedSize(product.sizes[0] ?? '');
      setSelectedFinishing(product.finishing[0] ?? '');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;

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
  }, [product, onClose]);

  if (!product) return null;

  const orderMessage = [
    `Halo percetakan-merchandise, saya ingin konsultasi & pesan produk *${product.name}*.`,
    selectedMaterial ? `- Material: ${selectedMaterial}` : '',
    selectedSize ? `- Ukuran: ${selectedSize}` : '',
    selectedFinishing ? `- Finishing: ${selectedFinishing}` : '',
    `Mohon informasi penawaran harga dan estimasi produksinya.`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = buildWhatsAppUrl(orderMessage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121212]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-slate-500 tabular-nums">
            <span className="font-sans font-semibold text-[#428d88]">
              {product.category}
            </span>
            {product.minOrder && (
              <>
                <span aria-hidden="true">·</span>
                <span>{product.minOrder}</span>
              </>
            )}
            {product.leadTime && (
              <>
                <span aria-hidden="true">·</span>
                <span>{product.leadTime}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal spesifikasi produk"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:text-[#121212] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Product Image & Base Price */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="aspect-[4/3] bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
              <ProductImage
                src={product.image}
                alt={product.imageAlt}
                title={product.name}
                priority
              />
            </div>

            <div className="pt-4 border-t border-slate-200">
              <p className="text-xs font-medium text-slate-500">Harga Dasar Studio</p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#121212] tabular-nums">
                {product.startingPrice}
              </p>
              <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                Harga final menyesuaikan kuantitas cetak, pilihan kertas/bahan, dan jenis finishing khusus.
              </p>
            </div>
          </div>

          {/* Right: Description & Technical Specifications */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h2
                id="product-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-[#121212] tracking-tight"
              >
                {product.name}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {product.description}
              </p>

              <div className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
                {/* Material */}
                <div className="py-4">
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#121212] uppercase">
                    Pilihan Material
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.materials.map((item) => {
                      const active = selectedMaterial === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setSelectedMaterial(item)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#428d88] bg-[#428d88]/10 text-[#121212]'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {active && <Check className="w-3 h-3 text-[#428d88] shrink-0" />}
                          <span>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Ukuran Standar */}
                <div className="py-4">
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#121212] uppercase">
                    Ukuran Standar
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.sizes.map((item) => {
                      const active = selectedSize === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setSelectedSize(item)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer font-mono tabular-nums ${
                            active
                              ? 'border-[#428d88] bg-[#428d88]/10 text-[#121212]'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {active && <Check className="w-3 h-3 text-[#428d88] shrink-0" />}
                          <span>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pilihan Finishing */}
                <div className="py-4">
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#121212] uppercase">
                    Pilihan Finishing
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.finishing.map((item) => {
                      const active = selectedFinishing === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setSelectedFinishing(item)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#428d88] bg-[#428d88]/10 text-[#121212]'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {active && <Check className="w-3 h-3 text-[#428d88] shrink-0" />}
                          <span>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <span className="text-xs text-slate-500">
                Klik spesifikasi di atas untuk menyertakan pilihan di pesan WhatsApp.
              </span>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212]"
              >
                Pesan via WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
