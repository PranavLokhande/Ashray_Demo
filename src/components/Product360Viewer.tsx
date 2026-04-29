import { useEffect, useRef, useState } from "react";
import { RotateCw, Play, Pause, MousePointer2 } from "lucide-react";

type Props = {
  frames?: string[];
  fallbackImage: string;
  fallbackVideo?: string;
  alt: string;
};

/**
 * 360° Product Viewer.
 * - Primary: frame gallery (drag/swipe through `frames`).
 * - Fallback: if a `fallbackVideo` is provided, plays a looping spin video.
 * - Last resort: synthesizes a 36-frame spin from a single image using CSS rotation
 *   so the experience still feels interactive on demo data.
 */
export function Product360Viewer({ frames, fallbackImage, fallbackVideo, alt }: Props) {
  const hasFrames = !!frames && frames.length > 1;
  const useVideo = !hasFrames && !!fallbackVideo;

  // Synthetic frame count when no real frames are supplied.
  const SYNTH_FRAMES = 36;
  const total = hasFrames ? frames!.length : SYNTH_FRAMES;

  const [index, setIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ startX: 0, startIndex: 0 });

  // Auto-rotate
  useEffect(() => {
    if (useVideo || !autoplay || dragging) return;
    const id = window.setInterval(() => {
      setIndex(i => (i + 1) % total);
    }, 80);
    return () => window.clearInterval(id);
  }, [autoplay, dragging, total, useVideo]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (useVideo) return;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    setDragging(true);
    setAutoplay(false);
    dragState.current = { startX: e.clientX, startIndex: index };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging || useVideo) return;
    const width = containerRef.current?.clientWidth ?? 1;
    const dx = e.clientX - dragState.current.startX;
    const framesMoved = Math.round((dx / width) * total);
    let next = (dragState.current.startIndex + framesMoved) % total;
    if (next < 0) next += total;
    setIndex(next);
  };

  const onPointerUp = () => setDragging(false);

  // Synthetic rotation angle (used only when no real frames)
  const angle = (index / total) * 360;

  return (
    <div className="relative aspect-square bg-gradient-to-br from-muted/50 to-secondary/30 rounded-3xl overflow-hidden select-none">
      <div
        ref={containerRef}
        className={`absolute inset-0 ${useVideo ? "" : dragging ? "cursor-grabbing" : "cursor-grab"}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        {useVideo ? (
          <video
            src={fallbackVideo}
            autoPlay={autoplay}
            loop
            muted
            playsInline
            className="w-full h-full object-contain p-8"
          />
        ) : hasFrames ? (
          <img
            src={frames![index]}
            alt={`${alt} — frame ${index + 1} of ${total}`}
            draggable={false}
            className="w-full h-full object-contain p-8 pointer-events-none"
          />
        ) : (
          <img
            src={fallbackImage}
            alt={alt}
            draggable={false}
            style={{ transform: `rotateY(${angle}deg)`, transformStyle: "preserve-3d" }}
            className="w-full h-full object-contain p-8 pointer-events-none transition-transform duration-75 ease-linear"
          />
        )}
      </div>

      {/* Badge */}
      <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-foreground/90 text-background text-[11px] font-bold backdrop-blur-md">
        <RotateCw className="h-3.5 w-3.5" /> 360° View
      </div>

      {/* Controls */}
      {!useVideo && (
        <button
          onClick={() => setAutoplay(a => !a)}
          aria-label={autoplay ? "Pause auto-rotation" : "Play auto-rotation"}
          className="absolute top-4 right-4 h-10 w-10 rounded-full bg-background/80 backdrop-blur-md border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all"
        >
          {autoplay ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      )}

      {/* Hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur-md border border-border text-[11px] font-medium text-muted-foreground">
        <MousePointer2 className="h-3 w-3" /> Drag to rotate
      </div>

      {/* Progress bar */}
      {!useVideo && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-border/40">
          <div
            className="h-full gradient-brand transition-[width] duration-75"
            style={{ width: `${((index + 1) / total) * 100}%` }}
          />
        </div>
      )}
    </div>
  );
}
