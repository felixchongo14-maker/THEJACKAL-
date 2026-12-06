import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  Calendar,
  Sparkles,
  Camera,
  Video,
  ChevronDown,
  ChevronUp,
  Check,
  Search,
  ArrowRight,
  Info
} from 'lucide-react';
import { SERVICES_DATA, ADD_ONS } from '../data/portfolioData';
import { ServiceCategory, PackageItem } from '../types';

interface ServiceAccordionProps {
  onSelectPackage: (pkg: PackageItem, service: ServiceCategory) => void;
}

export default function ServiceAccordion({ onSelectPackage }: ServiceAccordionProps) {
  // Initialize with the first service opened (Wedding Photography)
  const [openServiceIds, setOpenServiceIds] = useState<string[]>(['weddings']);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart':
        return <Heart className="w-5 h-5 text-[#c19a6b]" />;
      case 'Calendar':
        return <Calendar className="w-5 h-5 text-[#c19a6b]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#c19a6b]" />;
      case 'Camera':
        return <Camera className="w-5 h-5 text-[#c19a6b]" />;
      case 'Video':
        return <Video className="w-5 h-5 text-[#c19a6b]" />;
      default:
        return <Camera className="w-5 h-5 text-[#c19a6b]" />;
    }
  };

  const toggleService = (serviceId: string) => {
    setOpenServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const expandAll = () => {
    setOpenServiceIds(SERVICES_DATA.map((s) => s.id));
  };

  const collapseAll = () => {
    setOpenServiceIds([]);
  };

  // Filter categories based on category tab and search query
  const filteredServices = SERVICES_DATA.filter((service) => {
    const matchesFilter = activeFilter === 'all' || service.id === activeFilter;
    if (!matchesFilter) return false;

    if (!searchQuery.trim()) return true;

    const q = searchQuery.toLowerCase();
    const serviceMatch =
      service.title.toLowerCase().includes(q) ||
      service.description.toLowerCase().includes(q);
    const packageMatch = service.packages.some(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.details.toLowerCase().includes(q) ||
        `k${p.price}`.includes(q)
    );

    return serviceMatch || packageMatch;
  });

  return (
    <section id="services" className="relative py-16 sm:py-24 border-b border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c19a6b]/10 border border-[#c19a6b]/30 text-[10px] uppercase font-medium tracking-[0.4em] text-[#c19a6b] backdrop-blur-xl mb-3">
            Official 2026 Collection
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-light mb-3">
            Services <span className="text-white/30 italic font-serif">&amp;</span> Pricing in Mazabuka &amp; Zambia
          </h2>
          <p className="text-xs sm:text-sm text-[#aaa] font-light">
            Official 2026 price list for wedding photography, traditional ceremonies, portraits, corporate events, and cinematic videography across Mazabuka, Southern Province, and Zambia. Click any category to expand packages and inclusions.
          </p>
        </div>

        {/* Filter Tabs & Search Bar in Glassmorphic styling */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all backdrop-blur-xl ${
                activeFilter === 'all'
                  ? 'bg-white/95 text-black shadow-[0_0_18px_rgba(255,255,255,0.25)] border border-white font-semibold'
                  : 'bg-white/[0.04] border border-white/10 text-[#888] hover:text-white hover:border-white/20'
              }`}
            >
              All Categories
            </button>
            {SERVICES_DATA.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveFilter(service.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all backdrop-blur-xl ${
                  activeFilter === service.id
                    ? 'bg-white/95 text-black shadow-[0_0_18px_rgba(255,255,255,0.25)] border border-white font-semibold'
                    : 'bg-white/[0.04] border border-white/10 text-[#888] hover:text-white hover:border-white/20'
                }`}
              >
                {service.title.replace(' Photography', '')}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#888]" />
            <input
              type="text"
              placeholder="Search package or price..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white/[0.04] backdrop-blur-xl border border-white/15 focus:outline-none focus:ring-1 focus:ring-[#c19a6b] focus:border-[#c19a6b] text-white placeholder-[#666]"
            />
          </div>
        </div>

        {/* Expand / Collapse helpers */}
        <div className="flex items-center justify-between text-xs text-[#888] mb-4 px-1">
          <span className="text-[11px] tracking-wider uppercase">
            Showing {filteredServices.length} {filteredServices.length === 1 ? 'category' : 'categories'}
          </span>
          <div className="flex items-center gap-3 text-xs">
            <button
              onClick={expandAll}
              className="hover:text-[#c19a6b] transition-colors"
            >
              Expand All
            </button>
            <span className="text-white/10">•</span>
            <button
              onClick={collapseAll}
              className="hover:text-[#c19a6b] transition-colors"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Services Accordion List with Frosted Glass Cards */}
        <div className="space-y-4">
          {filteredServices.map((service) => {
            const isOpen = openServiceIds.includes(service.id);
            return (
              <div
                key={service.id}
                className={`bg-white/[0.03] backdrop-blur-2xl border transition-all duration-300 rounded-3xl overflow-hidden ${
                  isOpen
                    ? 'border-[#c19a6b]/40 shadow-[0_12px_40px_rgba(193,154,107,0.12)] ring-1 ring-[#c19a6b]/30'
                    : 'border-white/10 hover:border-white/20 hover:bg-white/[0.05] shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
                }`}
              >
                {/* Header (Clickable) */}
                <div
                  onClick={() => toggleService(service.id)}
                  className="p-5 sm:p-6 cursor-pointer flex items-start justify-between gap-4 select-none hover:bg-white/[0.02] transition-colors"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      toggleService(service.id);
                    }
                  }}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 shrink-0 mt-0.5 text-[#c19a6b]">
                      {getIcon(service.iconName)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="font-serif text-lg sm:text-xl font-light text-white">
                          {service.title}
                        </h3>
                        <span className="text-[10px] uppercase tracking-wider font-medium px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#aaa]">
                          {service.packages.length} Packages
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#aaa] mt-1 font-light">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-light text-[#aaa] hidden sm:inline">
                      {isOpen ? 'Close' : 'View Packages'}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-base transition-all ${
                        isOpen
                          ? 'bg-white text-black font-bold shadow-[0_0_15px_rgba(255,255,255,0.3)] border border-white'
                          : 'bg-white/10 text-[#aaa] hover:bg-white/20 hover:text-white border border-white/10'
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </div>
                  </div>
                </div>

                {/* Collapsible Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 sm:px-6 pt-2 border-t border-white/10">
                        {service.tagline && (
                          <p className="text-xs italic text-[#c19a6b] mb-4">
                            {service.tagline}
                          </p>
                        )}

                        <div className="space-y-3.5">
                          {service.packages.map((pkg) => (
                            <div
                              key={pkg.id}
                              className={`p-5 rounded-2xl border backdrop-blur-xl transition-all ${
                                pkg.popular
                                  ? 'bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-transparent border-white/30 shadow-lg shadow-black/40'
                                  : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                              }`}
                            >
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <h4 className="text-sm sm:text-base font-medium text-white">
                                      {pkg.name}
                                    </h4>
                                    {pkg.popular && (
                                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/90 text-black border border-white/40 shadow-xs">
                                        Popular
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-[#aaa] leading-relaxed font-light">
                                    {pkg.details}
                                  </p>
                                </div>

                                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/10">
                                  <div className="text-left sm:text-right">
                                    <span className="font-mono text-lg sm:text-xl font-medium text-white">
                                      K{pkg.price.toLocaleString()}
                                    </span>
                                    <span className="block text-[10px] text-[#888] uppercase tracking-wider">
                                      Kwacha (ZMW)
                                    </span>
                                  </div>

                                  <button
                                    onClick={() => onSelectPackage(pkg, service)}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-white/90 hover:bg-white text-black border border-white/50 backdrop-blur-xl transition-all shadow-[0_0_18px_rgba(255,255,255,0.18),0_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_0_25px_rgba(255,255,255,0.3)] active:scale-95"
                                  >
                                    <span>Select &amp; Book</span>
                                    <ArrowRight className="w-3.5 h-3.5 text-black" />
                                  </button>
                                </div>
                              </div>

                              {/* Features checklist if available */}
                              {pkg.features && pkg.features.length > 0 && (
                                <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                  {pkg.features.map((feat, idx) => (
                                    <div
                                      key={idx}
                                      className="flex items-center gap-1.5 text-[11px] text-[#bbb]"
                                    >
                                      <Check className="w-3 h-3 text-[#c19a6b] shrink-0" />
                                      <span>{feat}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Custom Add-Ons & Event Enhancements (Featuring Drone, Photobook, etc.) */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="text-base sm:text-lg font-serif text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#c19a6b]" />
                <span>Custom Add-Ons &amp; Enhancements</span>
              </h3>
              <p className="text-xs text-[#888] font-light mt-0.5">
                Elevate your event, wedding, or ceremony package with specialized coverage upgrades.
              </p>
            </div>
            <span className="self-start sm:self-auto text-[10px] uppercase font-mono tracking-wider text-[#c19a6b] bg-[#c19a6b]/10 border border-[#c19a6b]/30 px-3 py-1 rounded-full">
              Official 2026 Add-On Rates
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ADD_ONS.map((addon) => (
              <div
                key={addon.id}
                className="p-4 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-[#c19a6b]/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h4 className="text-xs sm:text-sm font-medium text-white group-hover:text-[#c19a6b] transition-colors">
                      {addon.name}
                    </h4>
                    <span className="font-mono text-xs font-semibold text-[#c19a6b] bg-black/50 px-2 py-0.5 rounded-lg border border-white/10 shrink-0">
                      +K{addon.price.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#aaa] font-light leading-relaxed">
                    {addon.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Currency Note matching the user's prompt */}
        <div className="mt-8 p-4 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 flex items-center justify-center gap-2 text-center text-xs text-[#aaa]">
          <Info className="w-4 h-4 text-[#c19a6b] shrink-0" />
          <span>
            <strong className="text-white">Official Currency:</strong> All prices quoted in Zambian Kwacha (K / ZMW). Based in Mazabuka, Southern Province — travel fees outside Mazabuka quoted upon request.
          </span>
        </div>
      </div>
    </section>
  );
}
