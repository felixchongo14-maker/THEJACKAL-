import { ShieldCheck, LogOut, Camera, HardDrive } from 'lucide-react';

interface StudioAdminBarProps {
  totalStored: number;
  onOpenPhotoManager: () => void;
  onLogout: () => void;
}

export default function StudioAdminBar({
  totalStored,
  onOpenPhotoManager,
  onLogout
}: StudioAdminBarProps) {
  return (
    <aside aria-label="Studio Administrator Controls" className="sticky top-20 z-30 bg-[#16130e]/90 backdrop-blur-2xl border-b border-[#c19a6b]/30 px-4 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.7)]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        {/* Left identity status */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#c19a6b]/20 text-[#c19a6b] font-medium border border-[#c19a6b]/40 text-[11px] uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Studio Staff Mode Active</span>
          </span>
          <span className="text-white/80 font-light hidden md:inline">
            Salifyanji Muntali &amp; Director Zee
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
            <HardDrive className="w-3 h-3" />
            <span>{totalStored} Permanent Photos</span>
          </span>
        </div>

        {/* Right action controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPhotoManager}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 hover:bg-white text-black font-semibold text-[11px] uppercase tracking-wider border border-white/50 backdrop-blur-xl transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)] active:scale-95"
          >
            <Camera className="w-3.5 h-3.5 text-black" />
            <span>Manage Photos</span>
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-[#ccc] hover:text-white font-medium text-[11px] border border-white/10 transition-colors"
            title="Exit administrator mode and return to public visitor view"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Exit Admin</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
