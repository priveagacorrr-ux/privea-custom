import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CANVA_LINK_URL,
  DEFAULT_WHATSAPP_MESSAGE,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/catalog';

export type ActivePage = 'home' | 'profil' | 'galery' | 'brief';

interface NavbarProps {
  activePage: ActivePage;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateTeam: () => void;
  onNavigateGallery: () => void;
  onNavigateBrief: () => void;
  onOpenPrePress: () => void;
}

export function Navbar({
  activePage,
  onNavigateHome,
  onNavigateTeam,
  onNavigateGallery,
  onNavigateBrief,
  onOpenPrePress,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  const handleNavHome = (targetId?: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(targetId);
  };

  const handleOpenGuide = () => {
    setMobileMenuOpen(false);
    onOpenPrePress();
  };

  const handleOpenTeam = () => {
    setMobileMenuOpen(false);
    onNavigateTeam();
  };

  const handleOpenGallery = () => {
    setMobileMenuOpen(false);
    onNavigateGallery();
  };

  const handleOpenBrief = () => {
    setMobileMenuOpen(false);
    onNavigateBrief();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#fcfdfd]/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleNavHome();
          }}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#121212] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#428d88]"
        >
          privea custom
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={handleOpenTeam}
            aria-current={activePage === 'profil' ? 'page' : undefined}
            className={`hover:text-[#121212] hover:underline underline-offset-4 decoration-[#428d88] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'profil'
                ? 'text-[#121212] underline underline-offset-4 decoration-2 decoration-[#428d88]'
                : ''
            }`}
          >
            Profil Kelompok
          </button>
          <a
            href="#katalog"
            onClick={(e) => {
              e.preventDefault();
              handleNavHome('katalog');
            }}
            className="hover:text-[#121212] hover:underline underline-offset-4 decoration-[#428d88] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Katalog Produk
          </a>
          <a
            href="#alur"
            onClick={(e) => {
              e.preventDefault();
              handleNavHome('alur');
            }}
            className="hover:text-[#121212] hover:underline underline-offset-4 decoration-[#428d88] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Alur Produksi
          </a>
          <button
            type="button"
            onClick={onOpenPrePress}
            className="hover:text-[#121212] hover:underline underline-offset-4 decoration-[#428d88] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Panduan File Cetak
          </button>
          <button
            type="button"
            onClick={handleOpenGallery}
            aria-current={activePage === 'galery' ? 'page' : undefined}
            className={`hover:text-[#121212] hover:underline underline-offset-4 decoration-[#428d88] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'galery'
                ? 'text-[#121212] underline underline-offset-4 decoration-2 decoration-[#428d88]'
                : ''
            }`}
          >
            Galery
          </button>
          <button
            type="button"
            onClick={handleOpenBrief}
            aria-current={activePage === 'brief' ? 'page' : undefined}
            className={`hover:text-[#121212] hover:underline underline-offset-4 decoration-[#428d88] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'brief'
                ? 'text-[#121212] underline underline-offset-4 decoration-2 decoration-[#428d88]'
                : ''
            }`}
          >
            Brief
          </button>
        </nav>

        {/* Zone 3: Primary CTA + Canva Link + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212]"
          >
            Konsultasi WhatsApp
          </a>

          <a
            href={CANVA_LINK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center justify-center gap-1 px-3.5 py-2 text-xs font-semibold text-[#428d88] bg-white border border-[#428d88]/40 hover:border-[#428d88] hover:bg-[#428d88]/5 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#428d88]"
          >
            Buka Canva
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-[#121212] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-[#fcfdfd] px-4 py-4 space-y-2">
          <nav className="flex flex-col space-y-1" aria-label="Navigasi Mobile">
            <button
              type="button"
              onClick={handleOpenTeam}
              aria-current={activePage === 'profil' ? 'page' : undefined}
              className={`text-left px-3 py-3 text-sm font-medium rounded-xl transition-colors cursor-pointer ${
                activePage === 'profil'
                  ? 'bg-[#428d88]/10 text-[#121212] font-semibold'
                  : 'text-[#121212] hover:bg-slate-100'
              }`}
            >
              Profil Kelompok
            </button>
            <a
              href="#katalog"
              onClick={(e) => {
                e.preventDefault();
                handleNavHome('katalog');
              }}
              className="px-3 py-3 text-sm font-medium text-[#121212] rounded-xl hover:bg-slate-100 transition-colors"
            >
              Katalog Produk
            </a>
            <a
              href="#alur"
              onClick={(e) => {
                e.preventDefault();
                handleNavHome('alur');
              }}
              className="px-3 py-3 text-sm font-medium text-[#121212] rounded-xl hover:bg-slate-100 transition-colors"
            >
              Alur Produksi
            </a>
            <button
              type="button"
              onClick={handleOpenGuide}
              className="text-left px-3 py-3 text-sm font-medium text-[#121212] rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Panduan File Cetak
            </button>
            <button
              type="button"
              onClick={handleOpenGallery}
              aria-current={activePage === 'galery' ? 'page' : undefined}
              className={`text-left px-3 py-3 text-sm font-medium rounded-xl transition-colors cursor-pointer ${
                activePage === 'galery'
                  ? 'bg-[#428d88]/10 text-[#121212] font-semibold'
                  : 'text-[#121212] hover:bg-slate-100'
              }`}
            >
              Galery
            </button>
            <button
              type="button"
              onClick={handleOpenBrief}
              aria-current={activePage === 'brief' ? 'page' : undefined}
              className={`text-left px-3 py-3 text-sm font-medium rounded-xl transition-colors cursor-pointer ${
                activePage === 'brief'
                  ? 'bg-[#428d88]/10 text-[#121212] font-semibold'
                  : 'text-[#121212] hover:bg-slate-100'
              }`}
            >
              Brief
            </button>
          </nav>

          <div className="pt-2 border-t border-slate-200 space-y-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center w-full px-4 py-3 text-sm font-semibold text-[#121212] bg-[#f8d00a] hover:bg-[#eec604] rounded-xl transition-colors"
            >
              Chat WhatsApp Langsung ({WHATSAPP_NUMBER_DISPLAY})
            </a>
            <a
              href={CANVA_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 w-full px-4 py-3 text-sm font-semibold text-[#428d88] bg-white border border-[#428d88]/40 hover:border-[#428d88] hover:bg-[#428d88]/5 rounded-xl transition-colors"
            >
              Buka Canva
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
