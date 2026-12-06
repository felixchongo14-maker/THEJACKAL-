import { useState } from 'react';
import { Phone, MessageSquare, Menu, X, Calendar, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import OfficialLogo from './OfficialLogo';

interface NavbarProps {
  onOpenQuoteModal: (packageId?: string) => void;
  isAdmin?: boolean;
  onOpenPhotoManager?: () => void;
}

export default function Navbar({ onOpenQuoteModal, isAdmin, onOpenPhotoManager }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Services & Pricing', href: '#services' },
    { name: 'Visual Journey', href: '#portfolio' },
    { name: 'Our Team', href: '#team' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const primaryPhone = CONTACT_INFO.phones[0];

  return (
    <header className="sticky top-0 z-40 bg-black/50 backdrop-blur-2xl text-[#e2e2e2] border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Official Brand Logo */}
          <a href="#" className="flex items-center group py-2">
            <OfficialLogo size="md" />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1.5 p-1 rounded-full bg-white/[0.03] backdrop-blur-xl border border-white/10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] uppercase tracking-widest text-[#aaa] hover:text-white px-3.5 py-1.5 rounded-full hover:bg-white/[0.08] transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            {isAdmin && onOpenPhotoManager && (
              <button
                type="button"
                onClick={onOpenPhotoManager}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider text-[#c19a6b] bg-[#c19a6b]/15 hover:bg-[#c19a6b]/25 border border-[#c19a6b]/40 backdrop-blur-md transition-all active:scale-95"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Staff Portal</span>
              </button>
            )}

            <a
              href={`https://wa.me/${primaryPhone.raw}?text=Hello%20Sally%20Louie%20Photography!%20I'd%20like%20to%20inquire%20about%20your%20services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-[#25D366] bg-[#25D366]/10 hover:bg-[#25D366]/20 transition-all border border-[#25D366]/30 backdrop-blur-md shadow-xs"
              title="Chat on WhatsApp"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => onOpenQuoteModal()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-white/90 hover:bg-white text-black border border-white/50 backdrop-blur-xl transition-all shadow-[0_0_20px_rgba(255,255,255,0.18),0_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_0_28px_rgba(255,255,255,0.3)] active:scale-95"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Request Quote</span>
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => onOpenQuoteModal()}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider bg-white/90 hover:bg-white text-black border border-white/50 backdrop-blur-xl shadow-[0_0_15px_rgba(255,255,255,0.2)] active:scale-95 transition-all"
            >
              Quote
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#aaa] hover:text-white focus:outline-none rounded-xl bg-white/[0.04] border border-white/10"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black/85 backdrop-blur-2xl border-b border-white/10 px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-xs uppercase tracking-widest text-[#aaa] hover:text-white hover:bg-white/[0.08] rounded-xl transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <a
              href={`tel:+${primaryPhone.raw}`}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs tracking-wider uppercase bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/10"
            >
              <Phone className="w-4 h-4 text-[#c19a6b]" />
              <span>Call: {primaryPhone.display}</span>
            </a>
            <a
              href={`https://wa.me/${primaryPhone.raw}?text=Hello%20Sally%20Louie%20Photography!`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs tracking-wider uppercase bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Us Directly</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
