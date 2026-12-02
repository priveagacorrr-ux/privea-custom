import { useState } from 'react';
import { SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, PRODUCTS, type ProductCategory, type ProductItem } from '../data/catalog';
import { ProductImage } from './ProductImage';

type FilterTab = 'Semua' | ProductCategory;

interface CatalogSectionProps {
  onSelectProduct: (product: ProductItem) => void;
}

export function CatalogSection({ onSelectProduct }: CatalogSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('Semua');

  const filteredProducts =
    activeTab === 'Semua'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeTab);

  const tabs: { key: FilterTab; label: string }[] = [
    { key: 'Semua', label: `Semua (${PRODUCTS.length})` },
    { key: 'Merchandise & Souvenir', label: 'Merchandise & Souvenir' },
    { key: 'Jasa Desain & Cetak', label: 'Jasa Desain & Cetak' },
  ];

  return (
    <section id="katalog" className="py-16 sm:py-20 bg-[#fcfdfd]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#428d88] uppercase">
              KATALOG PRODUKSI STUDIO
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#121212]"
              style={{ textWrap: 'balance' }}
            >
              Katalog Produk Percetakan percetakan-merchandise
            </h2>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter kategori produk"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl border border-slate-200 self-start lg:self-auto"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#121212] text-white'
                      : 'text-slate-600 hover:text-[#121212] hover:bg-white/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Product Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => {
            const quickOrderUrl = buildWhatsAppUrl(
              `Halo percetakan-merchandise, saya ingin memesan produk *${product.name}*${product.minOrder ? ` (${product.minOrder})` : ''}. Mohon informasi detail estimasi harga dan pengiriman.`
            );

            return (
              <article
                key={product.id}
                className="group flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* 4:3 Image Container + Quick "Pesan" Button */}
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`Lihat detail ${product.name}`}
                    className="block w-full h-full cursor-pointer text-left"
                  >
                    <ProductImage
                      src={product.image}
                      alt={product.imageAlt}
                      title={product.name}
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  {/* Scrim for button legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 via-black/15 to-transparent"
                  />

                  <a
                    href={quickOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Pesan
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Card Body */}
                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  {/* Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 font-mono tabular-nums">
                    <span className="font-sans font-medium text-[#428d88]">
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

                  <h3 className="mt-2.5 font-display text-xl font-semibold text-[#121212] tracking-tight">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left hover:text-[#428d88] transition-colors cursor-pointer"
                    >
                      {product.name}
                    </button>
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {product.summary}
                  </p>

                  {/* Aligned Price & Specs Action Footer */}
                  <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                    <span className="font-mono text-sm font-semibold text-[#121212] tabular-nums">
                      {product.startingPrice}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#121212] bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#428d88]"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5 text-[#428d88]" />
                      Spesifikasi
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
