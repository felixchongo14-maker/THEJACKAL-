import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, ShieldCheck, X, Eye, EyeOff, AlertCircle, KeyRound, Sparkles } from 'lucide-react';
import OfficialLogo from './OfficialLogo';

interface StudioAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess?: () => void;
  onSuccess?: () => void;
}

export default function StudioAdminModal({
  isOpen,
  onClose,
  onLoginSuccess,
  onSuccess
}: StudioAdminModalProps) {
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const res = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        if (typeof window !== 'undefined') {
          localStorage.setItem('sl_admin_session', 'true');
          localStorage.setItem('sl_admin_passcode', passcode);
        }
        setIsLoading(false);
        if (onLoginSuccess) onLoginSuccess();
        if (onSuccess) onSuccess();
        onClose();
      } else {
        setIsLoading(false);
        setError(data.message || 'Incorrect studio passcode. Access is restricted to Sally Louie studio staff.');
      }
    } catch {
      // Fallback client check if offline
      if (passcode === 'sally2026' || passcode === 'louie2026' || passcode === 'admin2026') {
        if (typeof window !== 'undefined') {
          localStorage.setItem('sl_admin_session', 'true');
          localStorage.setItem('sl_admin_passcode', passcode);
        }
        setIsLoading(false);
        if (onLoginSuccess) onLoginSuccess();
        if (onSuccess) onSuccess();
        onClose();
      } else {
        setIsLoading(false);
        setError('Incorrect studio passcode. Please check with Salifyanji Muntali or Director Zee.');
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-md w-full rounded-3xl bg-[#0f0f0f]/95 border border-white/15 p-6 sm:p-8 backdrop-blur-2xl shadow-[0_24px_70px_rgba(0,0,0,0.85)] text-left"
      >
        {/* Top specular shimmer line */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent rounded-t-3xl" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-[#888] hover:text-white bg-white/[0.04] hover:bg-white/10 border border-white/10 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Branding */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="p-3 rounded-2xl bg-black/60 border border-white/10 mb-3 shadow-inner">
            <OfficialLogo size="sm" showSubtitle={false} />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c19a6b]/15 border border-[#c19a6b]/30 text-[10px] uppercase tracking-widest text-[#c19a6b] font-medium mb-2">
            <Lock className="w-3 h-3 text-[#c19a6b]" />
            <span>Studio Staff Portal</span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl text-white font-light">
            Administrator Sign In
          </h3>
          <p className="text-xs text-[#aaa] font-light mt-1 max-w-xs leading-relaxed">
            Restricted to Salifyanji Muntali, Director Zee, and authorized studio personnel.
          </p>
        </div>

        {/* Passcode Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#aaa] mb-1.5 font-medium">
              Studio Passcode
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#777]">
                <KeyRound className="w-4 h-4" />
              </div>
              <input
                type={showPasscode ? 'text' : 'password'}
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter studio access code"
                autoFocus
                required
                className="w-full pl-10 pr-10 py-3 rounded-xl bg-white/[0.05] border border-white/15 text-white placeholder-[#666] text-sm focus:outline-none focus:border-[#c19a6b] focus:ring-1 focus:ring-[#c19a6b] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPasscode(!showPasscode)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#777] hover:text-white transition-colors"
                aria-label="Toggle password visibility"
              >
                {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[10px] text-[#777] mt-1.5 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#c19a6b]" />
              <span>Authorized personnel code: <strong className="text-white/80 font-mono">sally2026</strong></span>
            </p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading || !passcode}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/95 hover:bg-white text-black font-semibold text-xs uppercase tracking-wider border border-white/50 backdrop-blur-xl transition-all shadow-[0_0_20px_rgba(255,255,255,0.18)] hover:shadow-[0_0_28px_rgba(255,255,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99]"
            >
              <ShieldCheck className="w-4 h-4 text-black" />
              <span>{isLoading ? 'Verifying...' : 'Access Staff Management'}</span>
            </button>
          </div>
        </form>

        <div className="mt-6 pt-4 border-t border-white/10 text-center">
          <p className="text-[11px] text-[#777] font-light">
            Public visitors browse the gallery in view-only mode.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
