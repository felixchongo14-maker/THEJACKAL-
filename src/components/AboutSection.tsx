import { Camera, HeartHandshake, Eye, Sparkles } from 'lucide-react';
import { BRAND_STORY } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="relative py-16 sm:py-24 border-b border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-3xl p-8 sm:p-12 shadow-[0_16px_50px_rgba(0,0,0,0.6)] relative overflow-hidden">
          {/* Top specular shimmer edge */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />

          {/* Ambient luminous glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#c19a6b]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c19a6b]/10 border border-[#c19a6b]/30 text-[10px] uppercase font-medium tracking-[0.4em] text-[#c19a6b] backdrop-blur-xl mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Our Story &amp; Philosophy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-light mb-6">
              About Sally Louie Photography
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#bbb] leading-relaxed font-light mb-8">
              <p>{BRAND_STORY.aboutText[0]}</p>
              <p>{BRAND_STORY.aboutText[1]}</p>
            </div>

            {/* Core Pillars in Frosted Glass Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
              <div className="p-5 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-[#c19a6b]/30 transition-colors">
                <Eye className="w-5 h-5 text-[#c19a6b] mb-2" />
                <h4 className="text-xs font-medium text-white uppercase tracking-wider mb-1">
                  Honest Frames
                </h4>
                <p className="text-xs text-[#aaa] font-light leading-relaxed">
                  Focusing on candid, unmanufactured human joy and emotional resonance.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-[#c19a6b]/30 transition-colors">
                <Camera className="w-5 h-5 text-[#c19a6b] mb-2" />
                <h4 className="text-xs font-medium text-white uppercase tracking-wider mb-1">
                  Master Craftsmanship
                </h4>
                <p className="text-xs text-[#aaa] font-light leading-relaxed">
                  Top-tier cinema glass, modern lighting, and calibrated color science.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-[#c19a6b]/30 transition-colors">
                <HeartHandshake className="w-5 h-5 text-[#c19a6b] mb-2" />
                <h4 className="text-xs font-medium text-white uppercase tracking-wider mb-1">
                  Cultural Reverence
                </h4>
                <p className="text-xs text-[#aaa] font-light leading-relaxed">
                  Deep understanding of Zambian traditional ceremonies, protocol, and family sanctity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
