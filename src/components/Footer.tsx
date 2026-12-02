import { ArrowUpRight } from 'lucide-react';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  INSTAGRAM_HANDLE,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/catalog';

const CUSTOM_PRODUCTS_LIST = [
  'Pin Peniti & Gantungan Kunci Akrilik UV',
  'Mug Keramik Sublimasi SNI & Two-Tone',
  'Goodie Bag Spunbond & Tote Bag Kanvas',
];

const PRODUCTION_SERVICES_LIST = [
  'Pemeriksaan File & Bleed Gratis',
  'Digital Proofing Standar ISO 12647',
  'Sampel Fisik Pra-Cetak',
  'Pengiriman Ekspedisi Darat, Laut, & Udara',
];

interface FooterProps {
  onNavigateCatalog?: () => void;
}

export function Footer({ onNavigateCatalog }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);
  const instagramUrl = 'https://instagram.com/priveacustom_';

  return (
    <footer className="bg-[#121212] text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {/* Kolom 1: Brand & Kontak */}
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-white">
              percetakan-merchandise
            </p>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-sm">
              Studio percetakan boutique &amp; merchandise custom dengan kontrol warna
              presisi untuk kebutuhan kemasan, korespondensi, dan corporate gift brand Anda.
            </p>

            <div className="mt-6 space-y-2.5 text-sm">
              <div>
                <span className="text-slate-400 mr-2">WhatsApp:</span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono font-medium text-white hover:text-[#f8d00a] transition-colors tabular-nums"
                >
                  {WHATSAPP_NUMBER_DISPLAY}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div>
                <span className="text-slate-400 mr-2">Instagram:</span>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono font-medium text-white hover:text-[#428d88] transition-colors"
                >
                  {INSTAGRAM_HANDLE}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Kolom 2: Produk Kustom */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
              Produk Kustom
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {CUSTOM_PRODUCTS_LIST.map((item) => (
                <li key={item}>
                  <a
                    href="#katalog"
                    onClick={(e) => {
                      if (onNavigateCatalog) {
                        e.preventDefault();
                        onNavigateCatalog();
                      }
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Layanan Produksi & Jam Operasional */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
              Layanan Produksi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {PRODUCTION_SERVICES_LIST.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="text-xs text-slate-400">Jam Operasional Studio</p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#f8d00a] tabular-nums">
                Senin - Sabtu: 08:30 - 17:30 WIB
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} percetakan-merchandise. Hak Cipta Dilindungi.</p>
          <p className="font-mono">
            Standar Grafika Offset &amp; UV • Made with Precision
          </p>
        </div>
      </div>
    </footer>
  );
}
