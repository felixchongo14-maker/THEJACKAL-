import { useState } from 'react';
import { Phone, Mail, Instagram, MessageSquare, MapPin, Check, Copy, Heart, Lock } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import OfficialLogo from './OfficialLogo';

interface ContactFooterProps {
  onOpenQuoteModal: () => void;
  onOpenAdminModal?: () => void;
  isAdmin?: boolean;
}

export default function ContactFooter({
  onOpenQuoteModal,
  onOpenAdminModal,
  isAdmin
}: ContactFooterProps) {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2500);
  };

  return (
    <footer id="contact" className="relative bg-[#080808] text-[#e2e2e2] pt-16 pb-12 border-t border-white/10 overflow-hidden">
      {/* Background frosted glass gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-[#c19a6b]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Official Brand Logo in Footer */}
        <div className="flex flex-col items-center justify-center mb-6">
          <OfficialLogo size="footer" showSubtitle={false} />
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#c19a6b] font-medium mt-3">
            Sally Louie Photography • Official Identity
          </span>
        </div>

        <h3 className="font-serif text-3xl sm:text-4xl font-light mb-3 text-white">
          Get in Touch
        </h3>
        <p className="text-xs sm:text-sm text-[#aaa] max-w-md mx-auto mb-8 font-light leading-relaxed">
          Let’s discuss your upcoming wedding, traditional ceremony, portrait session, or corporate event. We look forward to telling your story.
        </p>

        {/* Contact Links & Numbers in Frosted Glass Box */}
        <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-3xl p-6 sm:p-8 max-w-xl mx-auto mb-10 shadow-[0_16px_50px_rgba(0,0,0,0.6)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mb-6">
            {/* Phone 1 */}
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between group hover:border-[#c19a6b]/40 transition-colors">
              <a
                href="tel:+260776839500"
                className="flex items-center gap-3 text-sm text-[#ccc] group-hover:text-white transition-colors"
              >
                <div className="p-2 rounded-xl bg-white/5 text-[#c19a6b]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[#888] block uppercase tracking-wider">Primary Line</span>
                  <span className="font-mono text-xs sm:text-sm">+260 776 839 500</span>
                </div>
              </a>
              <button
                onClick={() => copyToClipboard('+260776839500', 'Phone 1')}
                className="p-1.5 text-[#888] hover:text-[#c19a6b] transition-colors"
                title="Copy phone"
              >
                {copiedText === 'Phone 1' ? <Check className="w-3.5 h-3.5 text-[#c19a6b]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Phone 2 */}
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between group hover:border-[#c19a6b]/40 transition-colors">
              <a
                href="tel:+260770559279"
                className="flex items-center gap-3 text-sm text-[#ccc] group-hover:text-white transition-colors"
              >
                <div className="p-2 rounded-xl bg-white/5 text-[#c19a6b]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-[#888] block uppercase tracking-wider">Secondary Line</span>
                  <span className="font-mono text-xs sm:text-sm">+260 770 559 279</span>
                </div>
              </a>
              <button
                onClick={() => copyToClipboard('+260770559279', 'Phone 2')}
                className="p-1.5 text-[#888] hover:text-[#c19a6b] transition-colors"
                title="Copy phone"
              >
                {copiedText === 'Phone 2' ? <Check className="w-3.5 h-3.5 text-[#c19a6b]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Email */}
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between group hover:border-[#c19a6b]/40 transition-colors mb-6 text-left">
            <a
              href="mailto:sallylouimuntali@gmail.com"
              className="flex items-center gap-3 text-sm text-[#ccc] group-hover:text-white transition-colors truncate"
            >
              <div className="p-2 rounded-xl bg-white/5 text-[#c19a6b] shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="truncate">
                <span className="text-[10px] text-[#888] block uppercase tracking-wider">Email Inquiry</span>
                <span className="text-xs sm:text-sm truncate">sallylouimuntali@gmail.com</span>
              </div>
            </a>
            <button
              onClick={() => copyToClipboard('sallylouimuntali@gmail.com', 'Email')}
              className="p-1.5 text-[#888] hover:text-[#c19a6b] transition-colors shrink-0"
              title="Copy email"
            >
              {copiedText === 'Email' ? <Check className="w-3.5 h-3.5 text-[#c19a6b]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href="https://wa.me/260776839500?text=Hello%20Sally%20Louie%20Photography!%20I'd%20like%20to%20inquire%20about%20a%20booking."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#25D366] border border-[#25D366]/35 font-semibold text-xs uppercase tracking-wider backdrop-blur-xl transition-all shadow-sm active:scale-95"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Direct WhatsApp (+260 776 839 500)</span>
            </a>
            <button
              onClick={onOpenQuoteModal}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/90 hover:bg-white text-black font-semibold text-xs uppercase tracking-wider border border-white/50 backdrop-blur-xl transition-all shadow-[0_0_20px_rgba(255,255,255,0.18),0_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_0_28px_rgba(255,255,255,0.3)] active:scale-95"
            >
              <span>Instant Quote Builder</span>
            </button>
          </div>
        </div>

        {/* Social Handle */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-[#aaa] hover:text-white backdrop-blur-xl transition-colors mb-6">
          <Instagram className="w-4 h-4 text-[#c19a6b]" />
          <span>{CONTACT_INFO.instagram}</span>
        </div>

        {/* Location & Coverage with Semantic Microdata */}
        <address className="not-italic flex items-center justify-center gap-2 text-xs text-[#aaa] mb-6">
          <MapPin className="w-3.5 h-3.5 text-[#c19a6b]" />
          <span>
            Studio based in <strong className="font-medium text-white/90">Mazabuka, Southern Province</strong> • Serving Livingstone, Lusaka &amp; Across Zambia
          </span>
        </address>

        {/* Creator Credit & Copyright */}
        <div className="pt-8 border-t border-white/10 text-center space-y-2">
          <p className="text-xs font-light text-[#c19a6b] tracking-wide">
            {CONTACT_INFO.credit}
          </p>
          <div className="flex items-center justify-center gap-3 pt-1 flex-wrap">
            <p className="text-[11px] text-[#666] font-light">
              © 2026 Sally Louie Photography. All rights reserved. Capturing what matters, beautifully.
            </p>
            {onOpenAdminModal && (
              <>
                <span className="text-[#333] hidden sm:inline">•</span>
                <button
                  type="button"
                  onClick={onOpenAdminModal}
                  className="text-[10px] text-[#555] hover:text-[#c19a6b] transition-colors inline-flex items-center gap-1 font-mono uppercase tracking-wider"
                  title="Studio Staff Management Access"
                >
                  <Lock className="w-2.5 h-2.5" />
                  <span>{isAdmin ? 'Staff Mode Active' : 'Staff Access'}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
