import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Maximize2,
  Sparkles,
  MapPin,
  Tag,
  ArrowRight,
  Heart,
  Camera,
  Calendar,
  Video,
  Clock,
  Cpu,
  ShieldCheck,
  Settings
} from 'lucide-react';
import { PortfolioItem } from '../types';

interface PortfolioGalleryProps {
  items: PortfolioItem[];
  onSelectPhoto: (item: PortfolioItem) => void;
  onSelectPackage?: (packageId?: string) => void;
  isAdmin?: boolean;
  onOpenAdminManager?: () => void;
}

export default function PortfolioGallery({
  items,
  onSelectPhoto,
  onSelectPackage,
  isAdmin,
  onOpenAdminManager
}: PortfolioGalleryProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Works' },
    { id: 'weddings', label: 'Weddings & Kitchen Party' },
    { id: 'traditional', label: 'Traditional Ceremonies' },
    { id: 'portraits', label: 'Portraits & Studio' },
    { id: 'events', label: 'Events & Conferences' },
    { id: 'videography', label: 'Cinematic Videography' },
  ];

  const getCategoryCount = (catId: string) => {
    if (catId === 'all') return items.length;
    return items.filter((item) => item.category === catId).length;
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'weddings':
        return <Heart className="w-3.5 h-3.5 text-[#c19a6b]" />;
      case 'traditional':
        return <Sparkles className="w-3.5 h-3.5 text-[#c19a6b]" />;
      case 'portraits':
        return <Camera className="w-3.5 h-3.5 text-[#c19a6b]" />;
      case 'events':
        return <Calendar className="w-3.5 h-3.5 text-[#c19a6b]" />;
      case 'videography':
        return <Video className="w-3.5 h-3.5 text-[#c19a6b]" />;
      default:
        return <Camera className="w-3.5 h-3.5 text-[#c19a6b]" />;
    }
  };

  const categoryDescriptions: Record<string, { summary: string; pricingAnchor: string }> = {
    weddings: {
      summary: 'Complete documentary and editorial wedding coverage in Mazabuka, Southern Province, and across Zambia. Intimate bridal prep, ceremony traditions, and joyful reception first dances.',
      pricingAnchor: 'weddings'
    },
    traditional: {
      summary: 'Honoring sacred Zambian cultural ceremonies with dignity, vibrant Chitenge attire documentation, lobola negotiations, and multi-generational family blessings.',
      pricingAnchor: 'traditional'
    },
    portraits: {
      summary: 'Signature studio and outdoor portraits capturing natural poise, executive presence, and creative artistic identity with professional directional lighting.',
      pricingAnchor: 'portraits'
    },
    events: {
      summary: 'Comprehensive event coverage for corporate conferences, provincial summits across Southern Province, academic graduations, and prestigious gala banquets.',
      pricingAnchor: 'events'
    },
    videography: {
      summary: 'High-definition 4K cinematography directed by Director Zee with cinema lenses, DaVinci Resolve color grading, and broadcast-ready sound design.',
      pricingAnchor: 'videography'
    }
  };

  const filteredItems = items.filter((item) =>
    selectedFilter === 'all' ? true : item.category === selectedFilter
  );

  return (
    <section id="portfolio" className="relative py-16 sm:py-24 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c19a6b]/10 border border-[#c19a6b]/30 text-[10px] uppercase tracking-[0.3em] font-medium text-[#c19a6b] mb-3 backdrop-blur-xl shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Official Visual Portfolio</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-light mb-3">
            Visual Journey <span className="text-[#c19a6b] font-normal italic font-serif text-2xl sm:text-3xl block sm:inline sm:ml-2">Portfolio</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#aaa] font-light max-w-xl mx-auto leading-relaxed">
            Authentic photography and cinematic productions from Sally Louie Photography in Mazabuka, Southern Province, and across Zambia. Documenting weddings, traditional ceremonies, executive portraits, and events.
          </p>

          {/* Admin Banner (Only visible when studio staff is authenticated) */}
          {isAdmin && (
            <div className="mt-4 inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#c19a6b]/15 border border-[#c19a6b]/30 backdrop-blur-xl text-xs text-[#c19a6b]">
              <ShieldCheck className="w-4 h-4" />
              <span>Studio Staff Mode: You can upload or replace photos via the management portal.</span>
              {onOpenAdminManager && (
                <button
                  type="button"
                  onClick={onOpenAdminManager}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#c19a6b] text-black font-semibold text-[10px] uppercase tracking-wider hover:bg-white transition-colors"
                >
                  <Settings className="w-3 h-3" />
                  <span>Open Manager</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Glassmorphic Category Filter Bar */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-8">
          {categories.map((cat) => {
            const count = getCategoryCount(cat.id);
            const isSelected = selectedFilter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedFilter(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all flex items-center gap-2 backdrop-blur-2xl ${
                  isSelected
                    ? 'bg-white/95 text-black shadow-[0_0_18px_rgba(255,255,255,0.25)] border border-white font-semibold'
                    : 'bg-white/[0.04] border border-white/10 text-[#888] hover:text-white hover:bg-white/[0.08] hover:border-white/20'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full ${
                    isSelected
                      ? 'bg-black/20 text-black font-bold'
                      : 'bg-white/10 text-[#aaa]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Spotlight Info Banner in Glassmorphic Style */}
        {selectedFilter !== 'all' && categoryDescriptions[selectedFilter] && (
          <div className="max-w-3xl mx-auto mb-10 p-5 rounded-2xl bg-white/[0.03] backdrop-blur-2xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            <p className="text-xs text-[#bbb] font-light leading-relaxed">
              {categoryDescriptions[selectedFilter].summary}
            </p>
            <a
              href="#services"
              className="inline-flex items-center gap-1.5 text-xs text-[#c19a6b] hover:text-[#d4ac7d] font-semibold whitespace-nowrap transition-colors"
            >
              <span>View {categories.find((c) => c.id === selectedFilter)?.label} Pricing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredItems.map((item) => {
              const hasUploadedPhoto = Boolean(item.imageUrl);

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className="group relative rounded-3xl overflow-hidden bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-2xl border border-white/10 hover:border-[#c19a6b]/50 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] hover:shadow-[0_16px_48px_rgba(193,154,107,0.15)] transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Top specular shimmer edge */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

                  {/* Thumbnail / Visual Studio Frame */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/40">
                    {hasUploadedPhoto ? (
                      /* Real Image (Authentic client photography) */
                      <div
                        onClick={() => onSelectPhoto(item)}
                        className="relative w-full h-full cursor-pointer"
                      >
                        <img
                          src={item.imageUrl}
                          alt={`${item.title} - Sally Louie Photography, Mazabuka, Zambia`}
                          loading="lazy"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />

                        {/* Top floating badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
                          <span className="inline-flex items-center gap-1 text-[10px] font-medium tracking-wider uppercase text-[#c19a6b] bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-xl border border-white/10">
                            {getCategoryIcon(item.category)}
                            {item.categoryLabel}
                          </span>

                          {item.location && (
                            <span className="inline-flex items-center gap-1 text-[10px] text-white/90 bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-xl border border-white/10">
                              <MapPin className="w-3 h-3 text-[#c19a6b]" />
                              {item.location.split(',')[0]}
                            </span>
                          )}
                        </div>

                        {/* Official Studio Seal in corner */}
                        <div className="absolute bottom-2.5 right-2.5 pointer-events-none z-10">
                          <div className="bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-xl border border-white/15 flex items-center gap-1.5 shadow-lg">
                            <img
                              src="/official-logo.jpg"
                              alt="Sally Louie Photography Proof Seal"
                              referrerPolicy="no-referrer"
                              className="h-4 w-auto object-contain mix-blend-screen"
                            />
                            <span className="text-[8px] uppercase tracking-widest text-white/90 font-mono">
                              Studio Proof
                            </span>
                          </div>
                        </div>

                        {/* Hover Overlay with Lightbox trigger */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-medium text-[#c19a6b] uppercase tracking-wider">
                              Click to view high-res in Lightbox
                            </span>
                            <div className="p-2 rounded-xl bg-white/20 backdrop-blur-md text-white border border-white/20">
                              <Maximize2 className="w-4 h-4" />
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Authentic Glass Studio Production Card */
                      <div
                        onClick={() => onSelectPhoto(item)}
                        className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-b from-white/[0.04] via-black/20 to-black/60 backdrop-blur-xl cursor-pointer"
                      >
                        {/* Ambient gold glow */}
                        <div className="absolute -top-12 -right-12 w-36 h-36 bg-[#c19a6b]/15 rounded-full blur-2xl pointer-events-none" />

                        {/* Top info bar */}
                        <div className="relative z-10 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-medium tracking-wider uppercase text-[#c19a6b] bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-xl border border-[#c19a6b]/20">
                            {getCategoryIcon(item.category)}
                            {item.categoryLabel}
                          </span>

                          <span className="inline-flex items-center gap-1 text-[10px] text-white/70 bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-lg border border-white/10">
                            <Clock className="w-3 h-3 text-[#c19a6b]" />
                            {item.deliveryTime || 'Studio Master'}
                          </span>
                        </div>

                        {/* Center Official Logo & Title */}
                        <div className="relative z-10 my-auto text-center py-2">
                          <div className="inline-flex items-center justify-center p-2.5 rounded-2xl bg-black/50 backdrop-blur-md border border-white/10 mb-2 group-hover:border-[#c19a6b]/40 transition-all">
                            <img
                              src="/official-logo.jpg"
                              alt="Sally Louie"
                              referrerPolicy="no-referrer"
                              className="h-10 w-auto object-contain mix-blend-screen"
                            />
                          </div>
                          <p className="text-xs font-serif text-white/90 font-light">
                            {item.location}
                          </p>
                          {item.equipment && (
                            <div className="inline-flex items-center gap-1 text-[10px] text-[#aaa] mt-1 bg-white/[0.04] px-2 py-0.5 rounded-full border border-white/5">
                              <Cpu className="w-3 h-3 text-[#c19a6b]" />
                              <span>{item.equipment}</span>
                            </div>
                          )}
                        </div>

                        {/* Bottom studio label */}
                        <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between">
                          <span className="text-[10px] text-[#888] uppercase tracking-wider">
                            Studio Master
                          </span>
                          <span className="text-[10px] text-[#c19a6b] uppercase tracking-wider font-mono">
                            Sally Louie Archive
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Content & Metadata */}
                  <div className="p-5 bg-black/30 backdrop-blur-xl border-t border-white/10 flex flex-col flex-1 justify-between gap-3">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-base font-light text-white mb-1.5">
                          {item.title}
                        </h3>
                      </div>

                      <p className="text-xs text-[#aaa] font-light line-clamp-2 leading-relaxed mb-3">
                        {item.description}
                      </p>

                      {/* Technical shot specifications */}
                      {item.shotSpecs && item.shotSpecs.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {item.shotSpecs.slice(0, 3).map((spec) => (
                            <span
                              key={spec}
                              className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-lg bg-white/[0.04] border border-white/5 text-[#aaa]"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Bottom action bar */}
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                      {item.matchedPackage ? (
                        <button
                          type="button"
                          onClick={() => onSelectPackage?.(item.matchedPackageId)}
                          className="flex items-center gap-1.5 text-[11px] text-[#c19a6b] hover:text-white transition-colors truncate text-left"
                        >
                          <Tag className="w-3 h-3 text-[#c19a6b] shrink-0" />
                          <span className="truncate">{item.matchedPackage}</span>
                        </button>
                      ) : (
                        <span className="text-[11px] text-[#666]">Sally Louie Archive</span>
                      )}

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onSelectPhoto(item)}
                          className="text-xs text-[#c19a6b] hover:text-white font-medium inline-flex items-center gap-1 transition-colors"
                        >
                          <span>{hasUploadedPhoto ? 'View Full' : 'View Details'}</span>
                          <Maximize2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Gallery Action Footer in Glassmorphism Card */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-white/[0.03] backdrop-blur-2xl border border-white/10 text-center max-w-3xl mx-auto shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
          <Sparkles className="w-6 h-6 text-[#c19a6b] mx-auto mb-3" />
          <h4 className="font-serif text-xl sm:text-2xl text-white font-light mb-2">
            Have a Specific Venue or Concept in Mind?
          </h4>
          <p className="text-xs sm:text-sm text-[#aaa] font-light max-w-xl mx-auto mb-6 leading-relaxed">
            We photograph weddings, ceremonies, and cinematic productions across all 10 provinces in Zambia. Connect with Salifyanji Muntali and Director Zee to discuss custom vision boards or review full wedding galleries.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/260776839500?text=Hello%20Sally%20Louie%20Photography!%20I'd%20love%20to%20see%20more%20portfolio%20samples%20for%20my%20upcoming%20event."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#25D366] border border-[#25D366]/40 text-xs uppercase tracking-wider font-semibold backdrop-blur-xl transition-all shadow-sm"
            >
              <span>WhatsApp For Full Archive</span>
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/90 hover:bg-white text-black text-xs uppercase tracking-wider font-semibold border border-white/50 backdrop-blur-xl transition-all shadow-[0_0_20px_rgba(255,255,255,0.18),0_4px_16px_rgba(0,0,0,0.4)] hover:shadow-[0_0_28px_rgba(255,255,255,0.3)]"
            >
              <span>View All 2026 Packages</span>
              <ArrowRight className="w-3.5 h-3.5 text-black" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
