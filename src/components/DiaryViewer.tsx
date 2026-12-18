import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minus, Plus, RotateCcw, X } from 'lucide-react';

interface DiaryViewerProps {
  imageSrc: string;
}

export const DiaryViewer: React.FC<DiaryViewerProps> = ({ imageSrc }) => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [imageError, setImageError] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLightboxOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen]);

  const openInspector = (initialZoom = 1.65) => {
    setZoom(initialZoom);
    setPan({ x: 0, y: 0 });
    setIsLightboxOpen(true);
  };

  const adjustZoom = (delta: number) => {
    setZoom((prev) => {
      const next = Math.min(3.5, Math.max(1, Number((prev + delta).toFixed(2))));
      if (next === 1) {
        setPan({ x: 0, y: 0 });
      }
      return next;
    });
  };

  const resetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const limit = 240 * (zoom - 1);
    setPan({
      x: Math.max(-limit, Math.min(limit, dragStartRef.current.panX + dx)),
      y: Math.max(-limit, Math.min(limit, dragStartRef.current.panY + dy)),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    dragStartRef.current = null;
  };

  return (
    <>
      <div className="animate-diary-reveal relative mx-auto w-full max-w-[440px]">
        {/* Subtle physical diary backing shadow */}
        <div
          className="relative overflow-hidden rounded-sm border border-[#DED6C6] bg-[#F7F3EA] p-2 sm:p-2.5 shadow-[0_22px_48px_-16px_rgba(34,31,29,0.22),0_4px_12px_-4px_rgba(34,31,29,0.1)]"
        >
          <button
            type="button"
            onClick={() => openInspector(1.75)}
            aria-label="Open full view and zoom into the diary page"
            className="group relative block w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7D293B] cursor-zoom-in"
          >
            <div className="aspect-[1435/1982] w-full bg-[#EFE9DD]">
              {!imageError ? (
                <img
                  src={imageSrc}
                  alt="Decorated personal diary page with KitKat and Strawberry Mentos wrappers, handwritten bubbles reading Good Vibes that keeps me going, I never want a break from you, Moments I wish I could pause, and Thing that make me Happy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  <p className="font-display text-2xl text-[#221F1D]">Preserved Diary Page</p>
                  <p className="mt-2 text-sm text-[#635B54]">
                    The original diary photograph could not be loaded.
                  </p>
                </div>
              )}
            </div>
          </button>
        </div>

        {/* Clean external zoom control bar below the diary page so the photo stays 100% unobstructed */}
        <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#E3DCCF] pt-3">
          <span className="text-xs tracking-wide text-[#635B54]">
            Tap the page to zoom &amp; read every detail
          </span>
          <button
            type="button"
            onClick={() => openInspector(1.75)}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#D8CFC0] bg-[#FFFDF9] px-4 py-2 text-xs font-medium tracking-wide text-[#221F1D] transition-colors duration-200 hover:border-[#7D293B] hover:text-[#7D293B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D293B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Zoom In</span>
          </button>
        </div>
      </div>

      {/* Fullscreen Interactive Zoom Lightbox */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed diary page view"
          className="fixed inset-0 z-50 flex flex-col bg-[#1A1715]/94 backdrop-blur-sm"
        >
          {/* Top toolbar */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-[#FAF7F2] sm:px-6">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-display text-lg sm:text-xl tracking-wide truncate">
                Our Little Memory
              </span>
              <span className="hidden sm:inline text-xs text-white/60 tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => adjustZoom(-0.45)}
                disabled={zoom <= 1}
                aria-label="Zoom out"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={resetZoom}
                aria-label="Reset zoom"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-white/15 bg-white/5 px-3 text-xs font-medium text-white transition-colors hover:bg-white/15 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Reset</span>
              </button>
              <button
                type="button"
                onClick={() => adjustZoom(0.45)}
                disabled={zoom >= 3.5}
                aria-label="Zoom in"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close zoomed view"
                className="ml-1 flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/20 bg-white/10 px-3 text-xs font-medium text-white transition-colors hover:bg-white/20 whitespace-nowrap cursor-pointer"
              >
                <X className="h-4 w-4 sm:mr-1.5" aria-hidden="true" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>
          </div>

          {/* Interactive Pan & Zoom Viewport */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onDoubleClick={() => (zoom > 1 ? resetZoom() : setZoom(2.1))}
            className={`relative flex flex-1 items-center justify-center overflow-hidden p-3 sm:p-6 touch-none select-none ${
              zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
            }`}
          >
            <img
              src={imageSrc}
              alt="Zoomed view of the decorated diary page"
              referrerPolicy="no-referrer"
              draggable={false}
              onClick={() => {
                if (zoom === 1) setZoom(1.85);
              }}
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transition: isDragging ? 'none' : 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="max-h-full max-w-full object-contain shadow-2xl"
            />
          </div>

          <div className="border-t border-white/10 px-4 py-2.5 text-center text-xs text-white/65">
            {zoom > 1
              ? 'Drag to move around the page · Double-tap to reset'
              : 'Tap the image or + to zoom in'}
          </div>
        </div>
      )}
    </>
  );
};
