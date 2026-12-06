interface OfficialLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero' | 'footer';
  className?: string;
  showSubtitle?: boolean;
}

export default function OfficialLogo({
  size = 'md',
  className = '',
  showSubtitle = true,
}: OfficialLogoProps) {
  // Height configurations
  const heightClasses = {
    sm: 'h-8 sm:h-9',
    md: 'h-11 sm:h-12',
    lg: 'h-14 sm:h-16',
    hero: 'h-24 sm:h-32 lg:h-36',
    footer: 'h-14 sm:h-18',
  }[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Official Logo with frosted glass casing and gold shimmer */}
      <div className="relative flex items-center justify-center overflow-hidden rounded-xl sm:rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 p-1 shadow-[0_4px_20px_rgba(0,0,0,0.5)] group-hover:border-[#c19a6b]/40 transition-all duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-[#c19a6b]/10 pointer-events-none rounded-xl" />
        <img
          src="/official-logo.jpg"
          alt="Sally Louie Photography - Wedding & Portrait Photography in Mazabuka, Zambia"
          referrerPolicy="no-referrer"
          className={`${heightClasses} w-auto object-contain mix-blend-screen transition-transform duration-300 group-hover:scale-105`}
        />
      </div>

      {showSubtitle && size !== 'hero' && (
        <div className="hidden sm:flex flex-col text-left justify-center border-l border-white/10 pl-3">
          <span className="font-serif text-sm tracking-wide text-white font-light uppercase leading-none">
            Sally Louie
          </span>
          <span className="text-[9px] uppercase tracking-[0.25em] text-[#c19a6b] font-medium mt-1 leading-none">
            Official Brand • 2026
          </span>
        </div>
      )}
    </div>
  );
}
