import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceAccordion from './components/ServiceAccordion';
import PortfolioGallery from './components/PortfolioGallery';
import TeamSection from './components/TeamSection';
import AboutSection from './components/AboutSection';
import ContactFooter from './components/ContactFooter';
import QuoteEstimatorModal from './components/QuoteEstimatorModal';
import LightboxModal from './components/LightboxModal';
import FloatingActionBar from './components/FloatingActionBar';
import StudioAdminModal from './components/StudioAdminModal';
import StudioAdminBar from './components/StudioAdminBar';
import StudioAdminPhotoManager from './components/StudioAdminPhotoManager';
import { PackageItem, ServiceCategory, PortfolioItem } from './types';
import { PORTFOLIO_GALLERY } from './data/portfolioData';
import {
  fetchPermanentGalleryFromServer,
  saveImagePermanently,
  batchSaveImagesPermanently,
  deleteImagePermanently,
  syncBrowserCacheToServer,
  getAllImagesFromDB,
  isStudioAdmin,
  setStudioAdmin,
} from './utils/imageStorage';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState<string | undefined>();
  const [lightboxPhoto, setLightboxPhoto] = useState<PortfolioItem | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [serverPermanentCount, setServerPermanentCount] = useState(0);

  // Admin authentication state
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isAdminManagerOpen, setIsAdminManagerOpen] = useState(false);

  // Initialize portfolio items from baseline
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(PORTFOLIO_GALLERY);

  // Check admin session on mount
  useEffect(() => {
    setIsAdmin(isStudioAdmin());
  }, []);

  // Hydrate custom photographs from permanent website storage & auto-sync browser cache
  useEffect(() => {
    let isMounted = true;

    async function initializeAndSyncGallery() {
      setIsSyncing(true);
      try {
        // 1. Fetch current permanent gallery stored on the website server
        const serverItems = await fetchPermanentGalleryFromServer();
        const serverCount = Object.keys(serverItems).length;

        if (isMounted) {
          setServerPermanentCount(serverCount);
          if (serverCount > 0) {
            setPortfolioItems((prev) =>
              prev.map((item) => {
                const stored = serverItems[item.id];
                if (stored && stored.imageUrl) {
                  return { ...item, imageUrl: stored.imageUrl, isUploaded: true };
                }
                return item;
              })
            );
          }
        }

        // 2. Check if the user previously had photos uploaded in their browser cache/IndexedDB
        const localMap = await getAllImagesFromDB();
        const localEntries = Object.entries(localMap);

        if (localEntries.length > 0) {
          // Auto-migrate any browser cache photos to permanent website storage
          const { serverItems: updatedServerItems } = await syncBrowserCacheToServer();
          if (isMounted && updatedServerItems && Object.keys(updatedServerItems).length > 0) {
            setServerPermanentCount(Object.keys(updatedServerItems).length);
            setPortfolioItems((prev) =>
              prev.map((item) => {
                const stored = updatedServerItems[item.id];
                if (stored && stored.imageUrl) {
                  return { ...item, imageUrl: stored.imageUrl, isUploaded: true };
                }
                return item;
              })
            );
          }
        }
      } catch (err) {
        console.warn('Could not sync gallery with permanent website storage:', err);
      } finally {
        if (isMounted) setIsSyncing(false);
      }
    }

    initializeAndSyncGallery();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleManualSync = async () => {
    setIsSyncing(true);
    try {
      const { serverItems } = await syncBrowserCacheToServer();
      if (serverItems && Object.keys(serverItems).length > 0) {
        setServerPermanentCount(Object.keys(serverItems).length);
        setPortfolioItems((prev) =>
          prev.map((item) => {
            const stored = serverItems[item.id];
            if (stored && stored.imageUrl) {
              return { ...item, imageUrl: stored.imageUrl, isUploaded: true };
            }
            return item;
          })
        );
      }
    } catch (err) {
      console.error('Manual sync error:', err);
    } finally {
      setIsSyncing(false);
    }
  };

  const handleUpdateItemImage = async (itemId: string, newImageUrl: string) => {
    // Optimistic UI update
    setPortfolioItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, imageUrl: newImageUrl, isUploaded: true } : item
      )
    );

    setLightboxPhoto((prev) =>
      prev && prev.id === itemId ? { ...prev, imageUrl: newImageUrl, isUploaded: true } : prev
    );

    // Save permanently to website server storage
    try {
      const permanentUrl = await saveImagePermanently(itemId, newImageUrl);
      if (permanentUrl && permanentUrl !== newImageUrl) {
        setPortfolioItems((prev) =>
          prev.map((item) =>
            item.id === itemId ? { ...item, imageUrl: permanentUrl, isUploaded: true } : item
          )
        );
        setLightboxPhoto((prev) =>
          prev && prev.id === itemId ? { ...prev, imageUrl: permanentUrl, isUploaded: true } : prev
        );
      }
      setServerPermanentCount((prev) => prev + 1);
    } catch (err) {
      console.warn('Failed saving photo to permanent website storage:', err);
    }
  };

  const handleBatchUpdateImages = async (updates: { id: string; dataUrl: string }[]) => {
    // Optimistic UI update
    setPortfolioItems((prev) =>
      prev.map((item) => {
        const match = updates.find((u) => u.id === item.id);
        return match ? { ...item, imageUrl: match.dataUrl, isUploaded: true } : item;
      })
    );

    // Batch save permanently to website server storage
    try {
      const urlMap = await batchSaveImagesPermanently(updates);
      if (urlMap && Object.keys(urlMap).length > 0) {
        setPortfolioItems((prev) =>
          prev.map((item) => {
            const permUrl = urlMap[item.id];
            return permUrl ? { ...item, imageUrl: permUrl, isUploaded: true } : item;
          })
        );
        setServerPermanentCount(Object.keys(urlMap).length);
      }
    } catch (err) {
      console.warn('Failed batch saving photos to website storage:', err);
    }
  };

  const handleRemoveItemImage = async (itemId: string) => {
    setPortfolioItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, imageUrl: undefined, isUploaded: false } : item
      )
    );

    setLightboxPhoto((prev) =>
      prev && prev.id === itemId ? { ...prev, imageUrl: undefined, isUploaded: false } : prev
    );

    try {
      await deleteImagePermanently(itemId);
      setServerPermanentCount((prev) => Math.max(0, prev - 1));
    } catch (err) {
      console.warn('Failed deleting photo from website storage:', err);
    }
  };

  const handleAdminLoginSuccess = () => {
    setIsAdmin(true);
    setIsAdminModalOpen(false);
    setIsAdminManagerOpen(true);
  };

  const handleAdminLogout = () => {
    setStudioAdmin(false);
    setIsAdmin(false);
    setIsAdminManagerOpen(false);
  };

  const handleOpenQuoteModal = (packageId?: string) => {
    setSelectedPackageId(packageId);
    setIsQuoteModalOpen(true);
  };

  const handleSelectPackageFromAccordion = (pkg: PackageItem, service: ServiceCategory) => {
    setSelectedPackageId(pkg.id);
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#070709] text-[#e8e8ea] font-sans antialiased selection:bg-[#c19a6b] selection:text-black overflow-x-hidden">
      {/* Dynamic Glassmorphism Ambient Light Architecture */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        {/* Warm Champagne Gold Ambient Frosted Orb */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[500px] bg-[#c19a6b]/15 rounded-full blur-[160px] opacity-70" />
        
        {/* Celestial Frosted Silver Glow Orb */}
        <div className="absolute top-[35%] -left-48 w-[500px] h-[500px] bg-white/[0.03] rounded-full blur-[150px]" />
        
        {/* Midsection Golden Amber Accent Glow */}
        <div className="absolute top-[60%] -right-40 w-[600px] h-[600px] bg-[#c19a6b]/10 rounded-full blur-[180px] opacity-60" />
        
        {/* Subtle Bottom Deep Hearth Warmth */}
        <div className="absolute -bottom-32 left-1/3 w-[650px] h-[400px] bg-[#8c6b45]/12 rounded-full blur-[170px]" />

        {/* Micro Frosted Glass Specular Shimmer overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-white/[0.04] via-transparent to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10">
        {/* Top Navigation */}
        <Navbar
          onOpenQuoteModal={handleOpenQuoteModal}
          isAdmin={isAdmin}
          onOpenPhotoManager={() => setIsAdminManagerOpen(true)}
        />

        {/* Authenticated Studio Administrator Bar */}
        {isAdmin && (
          <StudioAdminBar
            totalStored={serverPermanentCount}
            onOpenPhotoManager={() => setIsAdminManagerOpen(true)}
            onLogout={handleAdminLogout}
          />
        )}

        <main>
          {/* Editorial Hero Section */}
          <Hero onOpenQuoteModal={() => handleOpenQuoteModal()} />

          {/* 2026 Services & Pricing Accordion */}
          <ServiceAccordion onSelectPackage={handleSelectPackageFromAccordion} />

          {/* Visual Journey Portfolio Showcase (View-only for visitors) */}
          <PortfolioGallery
            items={portfolioItems}
            onSelectPhoto={(item) => setLightboxPhoto(item)}
            onSelectPackage={(pkgId) => handleOpenQuoteModal(pkgId)}
            isAdmin={isAdmin}
            onOpenAdminManager={() => setIsAdminManagerOpen(true)}
          />

          {/* Team Section: Salifyanji Muntali & Director Zee */}
          <TeamSection />

          {/* Brand Narrative & Values */}
          <AboutSection />
        </main>

        {/* Contact & Official Footer with discreet admin access */}
        <ContactFooter
          onOpenQuoteModal={() => handleOpenQuoteModal()}
          onOpenAdminModal={() => (isAdmin ? setIsAdminManagerOpen(true) : setIsAdminModalOpen(true))}
          isAdmin={isAdmin}
        />

        {/* Floating Action Bar for Mobile Visitors */}
        <FloatingActionBar onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* Interactive Quote / Booking Calculator Modal */}
        <QuoteEstimatorModal
          isOpen={isQuoteModalOpen}
          onClose={() => setIsQuoteModalOpen(false)}
          preselectedPackageId={selectedPackageId}
        />

        {/* Fullscreen Lightbox Photo Viewer */}
        <LightboxModal
          item={lightboxPhoto}
          items={portfolioItems}
          onClose={() => setLightboxPhoto(null)}
          onNavigate={(newItem) => setLightboxPhoto(newItem)}
          onBookPackage={(pkgId) => handleOpenQuoteModal(pkgId)}
          isAdmin={isAdmin}
          onUpdateImage={isAdmin ? handleUpdateItemImage : undefined}
        />

        {/* Studio Administrator Passcode Login Modal */}
        <StudioAdminModal
          isOpen={isAdminModalOpen}
          onClose={() => setIsAdminModalOpen(false)}
          onSuccess={handleAdminLoginSuccess}
        />

        {/* Studio Administrator Photo Management Drawer/Modal */}
        <StudioAdminPhotoManager
          isOpen={isAdminManagerOpen && isAdmin}
          onClose={() => setIsAdminManagerOpen(false)}
          items={portfolioItems}
          onUpdateItemImage={handleUpdateItemImage}
          onBatchUpdateImages={handleBatchUpdateImages}
          onRemoveItemImage={handleRemoveItemImage}
          onManualSync={handleManualSync}
          isSyncing={isSyncing}
        />
      </div>
    </div>
  );
}
