import { ArrowDownRight } from 'lucide-react';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/catalog';

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  const handleScrollToCatalog = () => {
    const el = document.getElementById('katalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fcfdfd] via-[#f8fafc] to-[#fcfdfd] border-b border-slate-200">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(66,141,136,0.07),transparent_55%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-4xl flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#428d88] uppercase">
                BOUTIQUE CUSTOM PRINTING • PRECISION MERCHANDISE &amp; PACKAGING
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-[#121212] leading-[1.12] max-w-2xl"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
              >
                Cetak Identitas Brand Anda Lebih{' '}
                <span className="text-[#428d88]">Nyata</span> &amp; Berkarakter.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                percetakan-merchandise memproduksi produk merchandise kustom premium: pin &amp; gantungan
                kunci, mug keramik, hingga goodie bag &amp; tote bag ramah lingkungan.
                Dikerjakan dengan akurasi warna tinggi dan bahan pilihan.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleScrollToCatalog}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212]"
                >
                  Lihat Katalog Produk
                  <ArrowDownRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#121212] bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#428d88]"
                >
                  Konsultasi WhatsApp ({WHATSAPP_NUMBER_DISPLAY})
                </a>
              </div>
            </div>

            {/* 3 Poin Kepercayaan */}
            <div className="mt-10 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <div>
                <p className="font-mono text-xs font-semibold text-[#428d88] tabular-nums">
                  01 / MOQ FLEKSIBEL
                </p>
                <p className="mt-1 text-sm font-semibold text-[#121212]">
                  MOQ Rendah mulai 24–50 pcs
                </p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold text-[#428d88] tabular-nums">
                  02 / STANDAR ISO 12647
                </p>
                <p className="mt-1 text-sm font-semibold text-[#121212]">
                  Kalibrasi Warna CMYK 98%
                </p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold text-[#428d88] tabular-nums">
                  03 / QUALITY ASSURANCE
                </p>
                <p className="mt-1 text-sm font-semibold text-[#121212]">
                  Sampel Proof Sebelum Cetak Masal
                </p>
              </div>
            </div>
          </div>
      </div>
    </section>
  );
}
