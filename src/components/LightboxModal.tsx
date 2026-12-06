import { MouseEvent, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Tag, MapPin, Sparkles, ArrowRight, Clock, Cpu, Camera } from 'lucide-react';
import { PortfolioItem } from '../types';

interface LightboxModalProps {
  item: PortfolioItem | null;
  items: PortfolioItem[];
  onClose: () => void;
  onNavigate: (newItem: PortfolioItem) => void;
  onBookPackage?: (packageId?: string) => void;
  isAdmin?: boolean;
  onUpdateImage?: (itemId: string, newImageUrl: string) => void;
}

export default function LightboxModal({
  item,
  items,
  onClose,
  onNavigate,
  onBookPackage,
  isAdmin,
  onUpdateImage
}: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        const currentIndex = items.findIndex((i) => i.id === item.id);
        const prevIndex = (currentIndex - 1 + items.length) % items.length;
        onNavigate(items[prevIndex]);
      } else if (e.key === 'ArrowRight') {
        const currentIndex = items.findIndex((i) => i.id === item.id);
        const nextIndex = (currentIndex + 1) % items.length;
        onNavigate(items[nextIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, items, onClose, onNavigate]);

  if (!item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);

  const handlePrev = (e: MouseEvent) => {
    e.stopPropagation();
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onNavigate(items[prevIndex]);
  };

  const handleNext = (e: MouseEvent) => {
    e.stopPropagation();
    const nextIndex = (currentIndex + 1) % items.length;
    onNavigate(items[nextIndex]);
  };

  const handleBook = () => {
    onClose();
    if (onBookPackage) {
      onBookPackage(item.matchedPackageId);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 select-none animate-in fade-in duration-200"
    >
      {/* Top bar branding */}
      <div className="absolute top-4 left-4 z-50 flex items-center gap-2">
        <div className="p-1 rounded-xl bg-black/60 backdrop-blur-xl border border-white/10 flex items-center gap-2">
          <img
            src="/official-logo.jpg"
            alt="Sally Louie Photography"
            referrerPolicy="no-referrer"
            className="h-8 w-auto object-contain mix-blend-screen"
          />
          <span className="text-[10px] uppercase tracking-widest text-[#c19a6b] font-medium pr-2 hidden sm:inline">
            Official Proof Viewer
          </span>
        </div>
      </div>

      {/* Top bar controls */}
      <div className="absolute top-4 right-4 z-50 flex items-center gap-3">
        <span className="text-xs text-[#aaa] font-mono bg-black/60 backdrop-blur-xl px-3 py-1.5 rounded-xl border border-white/10 hidden sm:inline">
          {currentIndex + 1} / {items.length}
        </span>
        <button
          onClick={onClose}
          className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/15 backdrop-blur-xl shadow-lg"
          aria-label="Close lightbox"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Prev Button */}
      {items.length > 1 && (
        <button
          onClick={handlePrev}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-2xl bg-black/60 hover:bg-black/90 text-white transition-colors z-50 border border-white/15 backdrop-blur-xl shadow-xl active:scale-95"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {/* Next Button */}
      {items.length > 1 && (
        <button
          onClick={handleNext}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-2xl bg-black/60 hover:bg-black/90 text-white transition-colors z-50 border border-white/15 backdrop-blur-xl shadow-xl active:scale-95"
          aria-label="Next image"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {/* Main Glassmorphic Modal Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-4xl w-full max-h-[92vh] flex flex-col bg-black/70 backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.8)]"
      >
        {/* Visual Display */}
        <div className="relative flex-1 min-h-[40vh] max-h-[60vh] flex items-center justify-center overflow-hidden bg-black/50 group p-4">
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={`${item.title} - Sally Louie Photography, Mazabuka, Zambia`}
              className="max-h-[56vh] max-w-full w-auto object-contain rounded-xl transition-opacity duration-300 shadow-2xl"
            />
          ) : (
            /* Studio Proof Frame when real photo hasn't been uploaded yet */
            <div className="w-full max-w-md p-8 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 text-center flex flex-col items-center">
              <div className="p-3 rounded-2xl bg-black/60 border border-white/10 mb-4">
                <img
                  src="/official-logo.jpg"
                  alt="Sally Louie Photography Studio Proof - Mazabuka, Zambia"
                  referrerPolicy="no-referrer"
                  className="h-14 w-auto object-contain mix-blend-screen"
                />
              </div>
              <h4 className="font-serif text-xl text-white font-light mb-1">
                {item.title}
              </h4>
              <p className="text-xs text-[#c19a6b] uppercase tracking-widest font-medium mb-4">
                {item.categoryLabel} • {item.location}
              </p>
              {item.equipment && (
                <div className="inline-flex items-center gap-1.5 text-xs text-[#aaa] bg-white/[0.05] px-3 py-1 rounded-full border border-white/5 mb-3">
                  <Cpu className="w-3.5 h-3.5 text-[#c19a6b]" />
                  <span>{item.equipment}</span>
                </div>
              )}
              <p className="text-xs text-[#888] font-light max-w-sm mb-4">
                Authentic visual archive and production catalog from Sally Louie Photography in Mazabuka, Southern Province.
              </p>
              {isAdmin && onUpdateImage && (
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/90 hover:bg-white text-black text-xs font-semibold uppercase tracking-wider border border-white/50 backdrop-blur-xl cursor-pointer transition-all shadow-[0_0_20px_rgba(255,255,255,0.18),0_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_0_28px_rgba(255,255,255,0.3)]">
                  <Camera className="w-4 h-4 text-black" />
                  <span>Staff: Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                          const dataUrl = ev.target?.result as string;
                          if (dataUrl) {
                            onUpdateImage(item.id, dataUrl);
                          }
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </label>
              )}
            </div>
          )}

          {/* Official Studio Signature Proof Badge */}
          <div className="absolute bottom-4 right-4 pointer-events-none opacity-90 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/15 shadow-xl">
            <img
              src="/official-logo.jpg"
              alt="Sally Louie"
              referrerPolicy="no-referrer"
              className="h-4 w-auto object-contain mix-blend-screen"
            />
            <span className="text-[9px] uppercase tracking-widest text-[#c19a6b] font-medium">
              Studio Proof
            </span>
          </div>
        </div>

        {/* Metadata and Booking bar */}
        <div className="p-5 sm:p-6 bg-black/40 backdrop-blur-xl border-t border-white/10 flex flex-col gap-4 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              {/* Category & Location Badges */}
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#c19a6b] uppercase tracking-wider bg-[#c19a6b]/15 border border-[#c19a6b]/30 px-2.5 py-1 rounded-lg backdrop-blur-md">
                  <Tag className="w-3 h-3 text-[#c19a6b]" />
                  {item.categoryLabel}
                </span>

                {item.matchedPackage && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-white uppercase tracking-wider bg-white/10 border border-white/15 px-2.5 py-1 rounded-lg backdrop-blur-md">
                    <Sparkles className="w-3 h-3 text-[#c19a6b]" />
                    {item.matchedPackage}
                  </span>
                )}

                {item.location && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-[#aaa]">
                    <MapPin className="w-3 h-3 text-[#c19a6b]" />
                    {item.location}
                  </span>
                )}
              </div>

              <h3 className="font-serif text-lg sm:text-xl text-white font-light">
                {item.title}
              </h3>
              <p className="text-xs text-[#aaa] font-light mt-1 max-w-2xl leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Inquire / Book button */}
            <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
              <button
                onClick={handleBook}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/90 hover:bg-white text-black text-xs font-semibold uppercase tracking-wider whitespace-nowrap border border-white/50 backdrop-blur-xl transition-all shadow-[0_0_20px_rgba(255,255,255,0.18),0_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_0_28px_rgba(255,255,255,0.3)] active:scale-95"
              >
                <span>Book This Style</span>
                <ArrowRight className="w-3.5 h-3.5 text-black" />
              </button>
            </div>
          </div>

          {/* Bottom Thumbnails Strip */}
          {items.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pt-3 border-t border-white/10 scrollbar-none">
              {items.map((thumb) => {
                const isCurrent = thumb.id === item.id;
                return (
                  <button
                    key={thumb.id}
                    onClick={() => onNavigate(thumb)}
                    className={`relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border transition-all ${
                      isCurrent
                        ? 'border-[#c19a6b] ring-2 ring-[#c19a6b]/50 scale-105'
                        : 'border-white/10 opacity-50 hover:opacity-100'
                    }`}
                  >
                    {thumb.imageUrl ? (
                      <img
                        src={thumb.imageUrl}
                        alt={thumb.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-white/[0.05] flex items-center justify-center p-1">
                        <Camera className="w-4 h-4 text-[#c19a6b]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
