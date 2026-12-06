import { useState, useMemo } from 'react';
import { X, Check, Calculator, MessageSquare, Mail, Calendar, MapPin, User, Sparkles } from 'lucide-react';
import { SERVICES_DATA, ADD_ONS, CONTACT_INFO } from '../data/portfolioData';
import { PackageItem, ServiceCategory, AddOnOption } from '../types';
import OfficialLogo from './OfficialLogo';

interface QuoteEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedPackageId?: string;
}

export default function QuoteEstimatorModal({
  isOpen,
  onClose,
  preselectedPackageId
}: QuoteEstimatorModalProps) {
  // Find all packages flattened
  const allPackages = useMemo(() => {
    return SERVICES_DATA.flatMap((cat) =>
      cat.packages.map((pkg) => ({
        ...pkg,
        categoryTitle: cat.title,
        categoryId: cat.id
      }))
    );
  }, []);

  const initialPkgId = preselectedPackageId || allPackages[1]?.id || allPackages[0]?.id;
  const [selectedPkgId, setSelectedPkgId] = useState<string>(initialPkgId);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [locationCity, setLocationCity] = useState('Mazabuka, Southern Province');
  const [customNotes, setCustomNotes] = useState('');

  if (!isOpen) return null;

  const currentPkg = allPackages.find((p) => p.id === selectedPkgId) || allPackages[0];

  const toggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const selectedAddonsList = ADD_ONS.filter((a) => selectedAddonIds.includes(a.id));
  const addonsTotal = selectedAddonsList.reduce((acc, curr) => acc + curr.price, 0);
  const grandTotal = (currentPkg?.price || 0) + addonsTotal;

  // Compose WhatsApp message
  const primaryPhone = CONTACT_INFO.phones[0];
  const generateWhatsAppUrl = () => {
    const lines = [
      `*INQUIRY / BOOKING - SALLY LOUIE PHOTOGRAPHY*`,
      `-----------------------------------------`,
      `*Client:* ${clientName || 'Valued Client'}`,
      clientPhone ? `*Contact:* ${clientPhone}` : '',
      eventDate ? `*Target Date:* ${eventDate}` : '',
      `*Location:* ${locationCity || 'Zambia'}`,
      ``,
      `*Selected Package:*`,
      `• ${currentPkg.categoryTitle} - ${currentPkg.name} (K${currentPkg.price.toLocaleString()})`,
      ``,
      selectedAddonsList.length > 0 ? `*Selected Add-Ons:*` : '',
      ...selectedAddonsList.map((a) => `• ${a.name} (+K${a.price.toLocaleString()})`),
      selectedAddonsList.length > 0 ? `` : '',
      `*Estimated Total:* K${grandTotal.toLocaleString()} ZMW`,
      customNotes ? `\n*Additional Notes:* ${customNotes}` : '',
      `-----------------------------------------`,
      `Hello Salifyanji & Director Zee, please confirm availability for this shoot!`
    ].filter(Boolean);

    const message = lines.join('\n');
    return `https://wa.me/${primaryPhone.raw}?text=${encodeURIComponent(message)}`;
  };

  const generateMailtoUrl = () => {
    const subject = `Booking Inquiry: ${currentPkg.categoryTitle} - ${clientName || 'Client'}`;
    const body = `Hello Sally Louie Photography,\n\nI would like to inquire about booking:\n\nClient Name: ${clientName}\nPhone: ${clientPhone}\nEvent Date: ${eventDate}\nCity: ${locationCity}\n\nPackage: ${currentPkg.categoryTitle} - ${currentPkg.name} (K${currentPkg.price})\nAdd-ons: ${selectedAddonsList.map((a) => a.name).join(', ') || 'None'}\nEstimated Total: K${grandTotal} ZMW\n\nNotes: ${customNotes}\n\nLooking forward to hearing from you!\n`;
    return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-150"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-black/75 text-[#e2e2e2] rounded-3xl max-w-3xl w-full my-auto overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.85)] border border-white/15 backdrop-blur-2xl flex flex-col max-h-[92vh] relative"
      >
        {/* Top specular highlight */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />

        {/* Modal Header */}
        <div className="bg-white/[0.03] backdrop-blur-xl text-white p-5 sm:p-6 flex items-center justify-between border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <OfficialLogo size="sm" showSubtitle={false} />
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-light text-white">
                Customize Package &amp; Instant Quote
              </h3>
              <p className="text-xs text-[#aaa] font-light">
                Official 2026 Zambian Kwacha (K) Rates
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#888] hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close quote modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-6">
          {/* Step 1: Select Main Package */}
          <div>
            <label className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#c19a6b] mb-2">
              1. Select Primary Service Package
            </label>
            <div className="relative">
              <select
                value={selectedPkgId}
                onChange={(e) => setSelectedPkgId(e.target.value)}
                className="w-full px-4 py-3 text-sm font-light rounded-xl bg-[#141414] border border-white/10 focus:outline-none focus:ring-1 focus:ring-[#c19a6b] focus:border-[#c19a6b] text-white cursor-pointer"
              >
                {SERVICES_DATA.map((cat) => (
                  <optgroup key={cat.id} label={cat.title} className="bg-[#141414] text-white">
                    {cat.packages.map((pkg) => (
                      <option key={pkg.id} value={pkg.id} className="bg-[#141414] text-white">
                        {cat.title} — {pkg.name} (K{pkg.price.toLocaleString()})
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            {/* Current Package Overview Box */}
            {currentPkg && (
              <div className="mt-3 p-3.5 rounded-xl bg-[#15120d] border border-[#c19a6b]/30 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-white">
                    {currentPkg.categoryTitle}: <span className="font-light text-[#aaa]">{currentPkg.details}</span>
                  </p>
                </div>
                <div className="text-right shrink-0 ml-3">
                  <span className="font-mono text-base sm:text-lg font-medium text-white">
                    K{currentPkg.price.toLocaleString()}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Step 2: Optional Add-ons */}
          <div>
            <label className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#c19a6b] mb-2">
              2. Optional Custom Add-Ons
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ADD_ONS.map((addon) => {
                const isSelected = selectedAddonIds.includes(addon.id);
                return (
                  <div
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`p-3 rounded-xl border text-xs cursor-pointer select-none transition-all flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#1a1610] text-white border-[#c19a6b]/50 shadow-xs'
                        : 'bg-[#141414] text-[#ccc] border-white/5 hover:border-white/15'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="font-medium flex items-center gap-1.5 text-white">
                        <div
                          className={`w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-white border-white text-black' : 'border-white/20'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span>{addon.name}</span>
                      </div>
                      <p className={`text-[11px] leading-tight font-light ${isSelected ? 'text-[#aaa]' : 'text-[#777]'}`}>
                        {addon.description}
                      </p>
                    </div>
                    <span className={`font-mono text-xs font-medium shrink-0 ${isSelected ? 'text-[#c19a6b]' : 'text-[#888]'}`}>
                      +K{addon.price.toLocaleString()}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 3: Event & Contact Details */}
          <div>
            <label className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#c19a6b] mb-2">
              3. Event &amp; Booking Details
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <span className="text-[11px] text-[#888] mb-1 flex items-center gap-1 font-light">
                  <User className="w-3 h-3 text-[#c19a6b]" /> Your Full Name
                </span>
                <input
                  type="text"
                  placeholder="e.g. Kondwani Phiri"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[#141414] border border-white/10 text-white placeholder-[#555] focus:outline-none focus:ring-1 focus:ring-[#c19a6b] focus:border-[#c19a6b]"
                />
              </div>

              <div>
                <span className="text-[11px] text-[#888] mb-1 flex items-center gap-1 font-light">
                  <Calendar className="w-3 h-3 text-[#c19a6b]" /> Tentative Date
                </span>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[#141414] border border-white/10 text-white focus:outline-none focus:ring-1 focus:ring-[#c19a6b] focus:border-[#c19a6b]"
                />
              </div>

              <div>
                <span className="text-[11px] text-[#888] mb-1 flex items-center gap-1 font-light">
                  <MapPin className="w-3 h-3 text-[#c19a6b]" /> Shoot Location / City
                </span>
                <input
                  type="text"
                  placeholder="e.g. Mazabuka, Livingstone, Choma, Lusaka"
                  value={locationCity}
                  onChange={(e) => setLocationCity(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[#141414] border border-white/10 text-white placeholder-[#555] focus:outline-none focus:ring-1 focus:ring-[#c19a6b] focus:border-[#c19a6b]"
                />
              </div>

              <div>
                <span className="text-[11px] text-[#888] mb-1 flex items-center gap-1 font-light">
                  Your Phone / WhatsApp
                </span>
                <input
                  type="tel"
                  placeholder="e.g. +260 97..."
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[#141414] border border-white/10 text-white placeholder-[#555] focus:outline-none focus:ring-1 focus:ring-[#c19a6b] focus:border-[#c19a6b]"
                />
              </div>
            </div>

            <div className="mt-3">
              <span className="text-[11px] text-[#888] mb-1 block font-light">
                Special requests or vision notes (optional):
              </span>
              <textarea
                rows={2}
                placeholder="Tell Salifyanji & Director Zee about your venue, colors, or preferred schedule..."
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-[#141414] border border-white/10 text-white placeholder-[#555] focus:outline-none focus:ring-1 focus:ring-[#c19a6b] focus:border-[#c19a6b]"
              />
            </div>
          </div>
        </div>

        {/* Modal Sticky Footer with Grand Total & Dispatch Buttons */}
        <div className="p-5 sm:p-6 bg-[#0a0a0a] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          <div className="text-center sm:text-left w-full sm:w-auto">
            <span className="text-[10px] uppercase tracking-wider text-[#888] block font-light">
              Estimated Total (Zambian Kwacha)
            </span>
            <div className="flex items-baseline gap-2 justify-center sm:justify-start">
              <span className="font-mono text-2xl sm:text-3xl font-medium text-white">
                K{grandTotal.toLocaleString()}
              </span>
              <span className="text-xs text-[#888] font-light">
                ({selectedAddonIds.length} add-on{selectedAddonIds.length === 1 ? '' : 's'})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <a
              href={generateWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] border border-[#25D366]/40 font-medium text-xs uppercase tracking-wider transition-all shadow-sm active:scale-95"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Send via WhatsApp</span>
            </a>

            <a
              href={generateMailtoUrl()}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/90 hover:bg-white text-black font-semibold text-xs uppercase tracking-wider border border-white/50 backdrop-blur-xl transition-all shadow-[0_0_20px_rgba(255,255,255,0.18),0_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_0_28px_rgba(255,255,255,0.3)] active:scale-95"
            >
              <Mail className="w-4 h-4 text-black" />
              <span>Send via Email</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
