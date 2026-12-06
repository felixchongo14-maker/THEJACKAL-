import { useState, useRef, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Upload,
  Camera,
  Trash2,
  RefreshCw,
  CheckCircle2,
  SlidersHorizontal,
  FolderUp,
  HardDrive,
  Sparkles,
  Heart,
  Calendar,
  Video
} from 'lucide-react';
import { PortfolioItem } from '../types';

interface StudioAdminPhotoManagerProps {
  isOpen: boolean;
  onClose: () => void;
  items: PortfolioItem[];
  onUpdateItemImage: (itemId: string, newImageUrl: string) => void;
  onBatchUpdateImages?: (updates: { id: string; dataUrl: string }[]) => void;
  onRemoveItemImage?: (itemId: string) => void;
  onManualSync?: () => void;
  isSyncing?: boolean;
}

export default function StudioAdminPhotoManager({
  isOpen,
  onClose,
  items,
  onUpdateItemImage,
  onBatchUpdateImages,
  onRemoveItemImage,
  onManualSync,
  isSyncing
}: StudioAdminPhotoManagerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeSlotId, setActiveSlotId] = useState<string | null>(null);
  const [batchCategory, setBatchCategory] = useState<string>('auto');
  const [feedback, setFeedback] = useState<string | null>(null);

  const singleFileInputRef = useRef<HTMLInputElement>(null);
  const batchFileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const filteredItems = selectedCategory === 'all'
    ? items
    : items.filter((i) => i.category === selectedCategory);

  const uploadedCount = items.filter((i) => Boolean(i.imageUrl)).length;

  const handleTriggerSingleUpload = (slotId: string) => {
    setActiveSlotId(slotId);
    if (singleFileInputRef.current) {
      singleFileInputRef.current.value = '';
      singleFileInputRef.current.click();
    }
  };

  const handleSingleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activeSlotId) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        onUpdateItemImage(activeSlotId, dataUrl);
        setFeedback(`Photo successfully saved permanently to website storage!`);
        setTimeout(() => setFeedback(null), 4000);
      }
      setActiveSlotId(null);
    };
    reader.readAsDataURL(file);
  };

  const handleBatchFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileList: File[] = [];
    for (let i = 0; i < files.length; i++) {
      const f = files.item(i);
      if (f && f.type.startsWith('image/')) {
        fileList.push(f);
      }
    }
    if (fileList.length === 0) return;

    let targetPool = items;
    if (batchCategory !== 'auto') {
      targetPool = items.filter((it) => it.category === batchCategory);
      if (targetPool.length === 0) targetPool = items;
    }

    const emptySlots = targetPool.filter((it) => !it.imageUrl);
    const destinationSlots = emptySlots.length > 0 ? emptySlots : targetPool;

    const updates: { id: string; dataUrl: string }[] = [];
    let loadedCount = 0;

    fileList.forEach((file, index) => {
      const targetSlot = destinationSlots[index % destinationSlots.length];
      if (!targetSlot) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        if (dataUrl) {
          updates.push({ id: targetSlot.id, dataUrl });
          loadedCount++;

          if (loadedCount === fileList.length) {
            if (onBatchUpdateImages) {
              onBatchUpdateImages(updates);
            } else {
              updates.forEach((u) => onUpdateItemImage(u.id, u.dataUrl));
            }
            setFeedback(`Permanently saved ${updates.length} photo(s) to website storage!`);
            setTimeout(() => setFeedback(null), 4000);
          }
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'weddings':
        return <Heart className="w-3 h-3 text-[#c19a6b]" />;
      case 'traditional':
        return <Sparkles className="w-3 h-3 text-[#c19a6b]" />;
      case 'portraits':
        return <Camera className="w-3 h-3 text-[#c19a6b]" />;
      case 'events':
        return <Calendar className="w-3 h-3 text-[#c19a6b]" />;
      case 'videography':
        return <Video className="w-3 h-3 text-[#c19a6b]" />;
      default:
        return <Camera className="w-3 h-3 text-[#c19a6b]" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
    >
      {/* Hidden file inputs */}
      <input
        ref={singleFileInputRef}
        type="file"
        accept="image/*"
        onChange={handleSingleFileChange}
        className="hidden"
      />
      <input
        ref={batchFileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleBatchFileChange}
        className="hidden"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 15 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full max-h-[92vh] flex flex-col rounded-3xl bg-[#0d0d0d]/95 border border-white/15 backdrop-blur-2xl shadow-[0_24px_70px_rgba(0,0,0,0.9)] overflow-hidden text-left"
      >
        {/* Top shimmer border */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-t-3xl" />

        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-[#c19a6b]/15 text-[#c19a6b] border border-[#c19a6b]/30">
              <FolderUp className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-serif text-lg sm:text-xl text-white font-light">
                  Studio Staff Photo Manager
                </h3>
                <span className="text-[10px] uppercase font-semibold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  Admin Authorized
                </span>
              </div>
              <p className="text-xs text-[#888] font-light">
                {uploadedCount} of {items.length} gallery slots populated • Changes persist permanently on the website
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#888] hover:text-white bg-white/[0.04] hover:bg-white/10 border border-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Top Control Bar */}
        <div className="p-4 sm:p-5 bg-white/[0.02] border-b border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-[#888] font-light">Category:</span>
            {['all', 'weddings', 'traditional', 'portraits', 'events', 'videography'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-xl text-[11px] uppercase tracking-wider font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-white/90 text-black font-semibold'
                    : 'bg-white/[0.04] text-[#888] hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5 bg-black/40 px-2.5 py-1 rounded-xl border border-white/10 text-xs text-[#aaa]">
              <SlidersHorizontal className="w-3 h-3 text-[#c19a6b]" />
              <select
                value={batchCategory}
                onChange={(e) => setBatchCategory(e.target.value)}
                className="bg-transparent text-white text-xs focus:outline-none cursor-pointer"
              >
                <option value="auto" className="bg-[#141414] text-white">Auto (Open Slots)</option>
                <option value="weddings" className="bg-[#141414] text-white">Weddings</option>
                <option value="traditional" className="bg-[#141414] text-white">Traditional</option>
                <option value="portraits" className="bg-[#141414] text-white">Portraits</option>
                <option value="events" className="bg-[#141414] text-white">Events</option>
                <option value="videography" className="bg-[#141414] text-white">Videography</option>
              </select>
            </div>

            {onManualSync && (
              <button
                type="button"
                onClick={onManualSync}
                disabled={isSyncing}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs border border-white/15 disabled:opacity-50 transition-colors"
                title="Synchronize photos to permanent website storage"
              >
                <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin text-[#c19a6b]' : ''}`} />
                <span>{isSyncing ? 'Syncing...' : 'Sync Server'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => batchFileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/90 hover:bg-white text-black font-semibold text-xs uppercase tracking-wider border border-white/50 backdrop-blur-xl transition-all shadow-sm active:scale-95"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Batch Upload</span>
            </button>
          </div>
        </div>

        {/* Feedback alert */}
        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="px-6 py-2 bg-[#c19a6b]/20 border-b border-[#c19a6b]/30 text-[#c19a6b] text-xs font-medium flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{feedback}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Slot Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filteredItems.map((slot) => {
            const hasPhoto = Boolean(slot.imageUrl);
            return (
              <div
                key={slot.id}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-3.5 flex flex-col justify-between gap-3 hover:border-white/20 transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-black/60 shrink-0 border border-white/10 relative">
                    {hasPhoto ? (
                      <img
                        src={slot.imageUrl}
                        alt={slot.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#666]">
                        <Camera className="w-5 h-5 text-[#c19a6b]/60" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-wider text-[#c19a6b] font-medium">
                      {getCategoryIcon(slot.category)}
                      {slot.categoryLabel}
                    </span>
                    <h4 className="text-xs font-medium text-white truncate mt-0.5">
                      {slot.title}
                    </h4>
                    <p className="text-[10px] text-[#777] truncate">
                      {slot.location}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono text-[#888]">
                    {hasPhoto ? (
                      <span className="text-emerald-400 font-medium">Active Photo</span>
                    ) : (
                      <span>Empty Slot</span>
                    )}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleTriggerSingleUpload(slot.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10px] uppercase font-medium tracking-wider transition-colors"
                    >
                      <Upload className="w-3 h-3 text-[#c19a6b]" />
                      <span>{hasPhoto ? 'Replace' : 'Upload'}</span>
                    </button>

                    {hasPhoto && onRemoveItemImage && (
                      <button
                        type="button"
                        onClick={() => onRemoveItemImage(slot.id)}
                        className="p-1 rounded-lg text-[#666] hover:text-red-400 hover:bg-white/5 transition-colors"
                        title="Remove photo"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 bg-black/40 border-t border-white/10 flex items-center justify-between text-xs text-[#777]">
          <div className="flex items-center gap-2">
            <HardDrive className="w-3.5 h-3.5 text-emerald-400" />
            <span>Permanent website storage active</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
          >
            Done
          </button>
        </div>
      </motion.div>
    </div>
  );
}
