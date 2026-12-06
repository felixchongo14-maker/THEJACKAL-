import { Phone, MessageSquare, Calculator } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface FloatingActionBarProps {
  onOpenQuoteModal: () => void;
}

export default function FloatingActionBar({ onOpenQuoteModal }: FloatingActionBarProps) {
  const primaryPhone = CONTACT_INFO.phones[0];

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 sm:hidden">
      <div className="bg-black/60 backdrop-blur-2xl border border-white/15 rounded-2xl p-2 shadow-[0_16px_40px_rgba(0,0,0,0.8)] flex items-center justify-between gap-2">
        {/* WhatsApp */}
        <a
          href={`https://wa.me/${primaryPhone.raw}?text=Hello%20Sally%20Louie%20Photography!`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] border border-[#25D366]/40 font-semibold text-[11px] uppercase tracking-wider active:scale-95 transition-all"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>

        {/* Call Primary */}
        <a
          href={`tel:+${primaryPhone.raw}`}
          className="flex items-center justify-center p-2.5 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 active:scale-95 transition-all"
          aria-label="Call Sally Louie"
        >
          <Phone className="w-4 h-4 text-white" />
        </a>

        {/* Instant Quote */}
        <button
          onClick={onOpenQuoteModal}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/90 hover:bg-white text-black font-semibold text-[11px] uppercase tracking-wider border border-white/50 backdrop-blur-xl active:scale-95 transition-all shadow-[0_0_16px_rgba(255,255,255,0.22)]"
        >
          <Calculator className="w-3.5 h-3.5 text-black" />
          <span>Quote</span>
        </button>
      </div>
    </div>
  );
}
