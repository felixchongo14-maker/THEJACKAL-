import { Camera, Film, Sparkles, Award, ArrowUpRight } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/portfolioData';

export default function TeamSection() {
  return (
    <section id="team" className="relative py-16 sm:py-24 border-b border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c19a6b]/10 border border-[#c19a6b]/30 text-[10px] uppercase font-medium tracking-[0.4em] text-[#c19a6b] backdrop-blur-xl mb-3">
            Creative Minds Behind The Lens
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-light mb-3">
            Our Team
          </h2>
          <p className="text-xs sm:text-sm text-[#aaa] font-light">
            Passion, artistic direction, and seasoned storytelling at every single shoot.
          </p>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TEAM_MEMBERS.map((member, index) => (
            <div
              key={index}
              className="group relative bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-2xl border border-white/10 hover:border-[#c19a6b]/40 rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.4)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.6)] transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle top specular shimmer edge */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

              <div>
                {/* Header with distinguished typography monogram crest */}
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-white/[0.05] shrink-0 border border-[#c19a6b]/40 backdrop-blur-xl shadow-inner flex flex-col items-center justify-center relative group-hover:border-[#c19a6b] transition-colors">
                    <span className="font-serif text-xl font-medium tracking-wider text-[#c19a6b]">
                      {member.initials}
                    </span>
                    <div className="absolute -bottom-1 -right-1 p-1 rounded-md bg-[#0a0a0a] border border-[#c19a6b]/40 text-[#c19a6b]">
                      {member.iconType === 'camera' ? (
                        <Camera className="w-3 h-3" />
                      ) : (
                        <Film className="w-3 h-3" />
                      )}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-light text-white">
                      {member.name}
                    </h3>
                    <div className="text-xs sm:text-sm font-light text-[#c19a6b] mt-0.5 flex items-center gap-1.5 tracking-wide">
                      {member.iconType === 'camera' ? (
                        <Camera className="w-3.5 h-3.5" />
                      ) : (
                        <Film className="w-3.5 h-3.5" />
                      )}
                      <span>{member.role}</span>
                    </div>
                  </div>
                </div>

                {/* Bio text from user prompt */}
                <p className="text-xs sm:text-sm text-[#aaa] leading-relaxed mb-6 font-light">
                  {member.bio}
                </p>
              </div>

              {/* Bottom Focus Tag */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-[#888]">
                  <Sparkles className="w-3.5 h-3.5 text-[#c19a6b]" />
                  <span className="font-light text-[#ccc]">{member.focus}</span>
                </div>
                <span className="text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#888]">
                  Leadership
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Team Promise Banner */}
        <div className="mt-10 p-6 rounded-3xl bg-white/[0.03] backdrop-blur-2xl border border-white/10 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-3">
            <Award className="w-8 h-8 text-[#c19a6b] shrink-0" />
            <div>
              <h4 className="font-serif text-base font-light text-white">Direct Founder &amp; Creative Director Attention</h4>
              <p className="text-xs text-[#888] font-light">
                Salifyanji and Director Zee personally direct, shoot, and review your key projects.
              </p>
            </div>
          </div>
          <a
            href="https://wa.me/260776839500?text=Hello%20Salifyanji%20and%20Director%20Zee!%20I'd%20love%20to%20collaborate."
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-white/90 hover:bg-white text-black font-semibold uppercase tracking-wider text-xs whitespace-nowrap border border-white/50 backdrop-blur-xl transition-all shadow-[0_0_20px_rgba(255,255,255,0.18),0_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_0_28px_rgba(255,255,255,0.3)] inline-flex items-center gap-1.5 active:scale-95"
          >
            <span>Connect With The Directors</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-black" />
          </a>
        </div>
      </div>
    </section>
  );
}
