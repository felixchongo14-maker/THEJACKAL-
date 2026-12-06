import { motion } from 'motion/react';
import { ArrowDown, Calendar, Sparkles, Award, MapPin, CheckCircle2, MessageSquare } from 'lucide-react';
import { BRAND_STORY, CONTACT_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const primaryPhone = CONTACT_INFO.phones[0];

  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-white/10">
      {/* Dynamic ambient glass illumination glow */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[360px] bg-[#c19a6b]/20 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-white/[0.03] rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Official Brand Master Logo Glass Pedestal */}
        <motion.div
          initial={{ opacity: 0, y: 15, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center mb-8"
        >
          <div className="relative group p-6 sm:p-7 rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.6)] max-w-lg w-full flex flex-col items-center transition-all duration-300 hover:border-[#c19a6b]/40 hover:bg-white/[0.06] hover:shadow-[0_16px_50px_rgba(193,154,107,0.15)]">
            {/* Top specular highlight edge */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none rounded-t-3xl" />
            
            {/* Ambient gold glow behind the official logo */}
            <div className="absolute inset-0 bg-radial from-[#c19a6b]/15 via-transparent to-transparent opacity-60 rounded-3xl pointer-events-none" />

            {/* Official Logo (Uploaded by User) */}
            <div className="relative z-10 flex flex-col items-center">
              <img
                src="/official-logo.jpg"
                alt="Sally Louie Photography - Wedding, Portrait & Event Photography in Mazabuka, Zambia"
                referrerPolicy="no-referrer"
                className="h-24 sm:h-32 lg:h-36 w-auto object-contain mix-blend-screen transition-transform duration-500 group-hover:scale-105 filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
              />
              
              <div className="flex items-center gap-2 pt-3 mt-3 border-t border-white/10 w-full justify-center text-[10px] uppercase tracking-[0.3em] text-[#c19a6b] font-medium">
                <Sparkles className="w-3.5 h-3.5 text-[#c19a6b]" />
                <span>Premier Photography &amp; Videography • Mazabuka, Zambia</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Hero Main Heading (H1 for Search Engine Optimization) */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white mb-6 leading-[1.2]"
        >
          Capturing What Matters, <span className="text-[#c19a6b] italic font-normal">Beautifully.</span>
        </motion.h1>

        {/* Hero Lead Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="text-base sm:text-lg text-[#bbb] max-w-3xl mx-auto mb-4 font-light leading-relaxed"
        >
          {BRAND_STORY.aboutText[0]}
        </motion.p>

        {/* Quote */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="text-sm sm:text-base italic text-[#c19a6b] font-serif tracking-wide mb-10"
        >
          “{BRAND_STORY.quote}”
        </motion.p>

        {/* Call to Actions in Glassmorphic styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <a
            href="#services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/90 hover:bg-white text-black font-semibold text-xs uppercase tracking-widest transition-all shadow-[0_0_25px_rgba(255,255,255,0.22),0_8px_25px_rgba(0,0,0,0.5)] border border-white/60 backdrop-blur-xl hover:scale-[1.02] active:scale-98"
          >
            <span>Explore Pricing &amp; Services</span>
            <ArrowDown className="w-4 h-4 text-black" />
          </a>

          <button
            onClick={onOpenQuoteModal}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white border border-white/25 backdrop-blur-2xl font-medium text-xs uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-98 shadow-[0_4px_24px_rgba(255,255,255,0.05)]"
          >
            <Calendar className="w-4 h-4 text-white/90" />
            <span>Customize Package &amp; Quote</span>
          </button>

          <a
            href={`https://wa.me/${primaryPhone.raw}?text=Hello%20Sally%20Louie%20Photography!%20I'd%20like%20to%20check%20availability%20for%20a%20shoot.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#25D366] border border-[#25D366]/40 backdrop-blur-xl font-medium text-xs uppercase tracking-widest transition-all shadow-[0_4px_20px_rgba(37,211,102,0.15)]"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WhatsApp Quick Chat</span>
          </a>
        </motion.div>

        {/* Brand Proof Pillars in Frosted Glass Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8 border-t border-white/10 text-left"
        >
          <div className="relative group flex items-start gap-3 p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-xl border border-white/10 hover:border-[#c19a6b]/30 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            <div className="p-2 rounded-xl bg-[#c19a6b]/10 border border-[#c19a6b]/20 shrink-0">
              <Award className="w-4 h-4 text-[#c19a6b]" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">6+ Years</p>
              <p className="text-xs text-[#888]">Professional Mastery</p>
            </div>
          </div>

          <div className="relative group flex items-start gap-3 p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-xl border border-white/10 hover:border-[#c19a6b]/30 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            <div className="p-2 rounded-xl bg-[#c19a6b]/10 border border-[#c19a6b]/20 shrink-0">
              <CheckCircle2 className="w-4 h-4 text-[#c19a6b]" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Honest Frames</p>
              <p className="text-xs text-[#888]">Unstaged &amp; Natural</p>
            </div>
          </div>

          <div className="relative group flex items-start gap-3 p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-xl border border-white/10 hover:border-[#c19a6b]/30 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            <div className="p-2 rounded-xl bg-[#c19a6b]/10 border border-[#c19a6b]/20 shrink-0">
              <MapPin className="w-4 h-4 text-[#c19a6b]" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Mazabuka Based</p>
              <p className="text-xs text-[#888]">Southern Province &amp; Nationwide</p>
            </div>
          </div>

          <div className="relative group flex items-start gap-3 p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-xl border border-white/10 hover:border-[#c19a6b]/30 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            <div className="p-2 rounded-xl bg-[#c19a6b]/10 border border-[#c19a6b]/20 shrink-0">
              <Sparkles className="w-4 h-4 text-[#c19a6b]" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Dual Mastery</p>
              <p className="text-xs text-[#888]">Photo &amp; Video Cinema</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
