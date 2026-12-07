import { useEffect, useState } from 'react';
import { BriefPage } from './components/BriefPage';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { GalleryPage } from './components/GalleryPage';
import { HeroSection } from './components/HeroSection';
import { Navbar, type ActivePage } from './components/Navbar';
import { PrePressModal } from './components/PrePressModal';
import { ProductModal } from './components/ProductModal';
import { ProductionFlowSection } from './components/ProductionFlowSection';
import { TeamProfilePage } from './components/TeamProfilePage';
import type { ProductItem } from './data/catalog';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(() => {
    if (window.location.hash === '#galery') return 'galery';
    if (window.location.hash === '#profil-kelompok') return 'profil';
    if (window.location.hash === '#brief') return 'brief';
    return 'home';
  });
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [isPrePressOpen, setIsPrePressOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#galery') {
        setActivePage('galery');
      } else if (window.location.hash === '#profil-kelompok') {
        setActivePage('profil');
      } else if (window.location.hash === '#brief') {
        setActivePage('brief');
      } else {
        setActivePage('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigateHome = (sectionId?: string) => {
    setActivePage('home');
    const targetHash = sectionId ? `#${sectionId}` : '#';
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateTeam = () => {
    setActivePage('profil');
    if (window.location.hash !== '#profil-kelompok') {
      window.history.pushState(null, '', '#profil-kelompok');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateGallery = () => {
    setActivePage('galery');
    if (window.location.hash !== '#galery') {
      window.history.pushState(null, '', '#galery');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateBrief = () => {
    setActivePage('brief');
    if (window.location.hash !== '#brief') {
      window.history.pushState(null, '', '#brief');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfdfd] text-[#121212]">
      <Navbar
        activePage={activePage}
        onNavigateHome={handleNavigateHome}
        onNavigateTeam={handleNavigateTeam}
        onNavigateGallery={handleNavigateGallery}
        onNavigateBrief={handleNavigateBrief}
        onOpenPrePress={() => setIsPrePressOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'profil' ? (
          <TeamProfilePage onBackHome={() => handleNavigateHome()} />
        ) : activePage === 'galery' ? (
          <GalleryPage onBackHome={() => handleNavigateHome()} />
        ) : activePage === 'brief' ? (
          <BriefPage onBackHome={() => handleNavigateHome()} />
        ) : (
          <>
            <HeroSection />
            <CatalogSection onSelectProduct={(product) => setSelectedProduct(product)} />
            <ProductionFlowSection onOpenPrePress={() => setIsPrePressOpen(true)} />
          </>
        )}
      </main>

      <Footer onNavigateCatalog={() => handleNavigateHome('katalog')} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <PrePressModal
        isOpen={isPrePressOpen}
        onClose={() => setIsPrePressOpen(false)}
      />
    </div>
  );
}
