import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Volume2, VolumeX, Play, Pause } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import phoneVideo from "@/assets/hero-video-phone.mp4";
import headphonesVideo from "@/assets/hero-video-headphones.mp4";
import laptopVideo from "@/assets/hero-video-laptop.mp4";

const slides = [
  {
    tag: "iPhone 16 Pro Series",
    eyebrow: "Now at Ashray",
    title: "Titanium.",
    titleAccent: "So strong. So light. So Pro.",
    subtitle: "Camera Control. A18 Pro chip. Apple Intelligence. Reserve in-store today.",
    cta: "Shop iPhone",
    href: "/products",
    video: phoneVideo,
  },
  {
    tag: "Premium Audio",
    eyebrow: "Sound, reimagined",
    title: "Hear every detail.",
    titleAccent: "Lose yourself in it.",
    subtitle: "Studio-grade headphones from Sony, Bose, JBL & Apple — up to 40% off.",
    cta: "Explore Audio",
    href: "/products",
    video: headphonesVideo,
  },
  {
    tag: "Pro Workstations",
    eyebrow: "Built for creators",
    title: "Supercharged.",
    titleAccent: "For pros who push limits.",
    subtitle: "M-series MacBooks, ROG, ThinkPad & more. EMI from ₹2,499/mo.",
    cta: "Shop Laptops",
    href: "/products",
    video: laptopVideo,
  },
];

export function Hero() {
  const [idx, setIdx] = useState(0);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  // Parallax on scroll (Apple-style)
  useEffect(() => {
    const onScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setScrollY(Math.max(0, -rect.top));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track video progress for the progress bar
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => setProgress(v.duration ? (v.currentTime / v.duration) * 100 : 0);
    const onEnd = () => setIdx(i => (i + 1) % slides.length);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", onEnd);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", onEnd);
    };
  }, [idx]);

  // Reset & autoplay on slide change
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    setProgress(0);
    if (playing) v.play().catch(() => {});
  }, [idx, playing]);

  const s = slides[idx];

  // Parallax math
  const parallax = Math.min(scrollY * 0.4, 200);
  const fade = Math.max(0, 1 - scrollY / 500);
  const scale = 1 + Math.min(scrollY / 4000, 0.08);

  return (
    <section ref={containerRef} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-black text-white">
      {/* Video stack */}
      <div className="absolute inset-0">
        {slides.map((slide, i) => (
          <video
            key={slide.video}
            ref={i === idx ? videoRef : undefined}
            src={slide.video}
            autoPlay
            muted={muted}
            playsInline
            loop={false}
            preload={i === idx ? "auto" : "metadata"}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-out"
            style={{
              opacity: i === idx ? 1 : 0,
              transform: `scale(${scale}) translateY(${parallax * 0.2}px)`,
              transformOrigin: "center",
            }}
          />
        ))}
        {/* Cinematic vignettes / gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />
        <div
          className="absolute -inset-20 opacity-40 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle at 30% 70%, var(--primary), transparent 60%)" }}
        />
      </div>

      {/* Content */}
      <div
        className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-24 lg:px-12 lg:pb-32"
        style={{ transform: `translateY(${-parallax * 0.5}px)`, opacity: fade }}
      >
        <div key={idx} className="max-w-3xl animate-fade-up">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.18em] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-primary-glow" />
            <span className="text-white/90">{s.tag}</span>
            <span className="text-white/50">·</span>
            <span className="text-white/70">{s.eyebrow}</span>
          </div>

          <h1 className="font-display font-semibold tracking-[-0.04em] leading-[0.95] text-[clamp(2.75rem,7vw,6.5rem)]">
            <span className="block">{s.title}</span>
            <span className="block bg-gradient-to-r from-white via-white to-primary-glow bg-clip-text text-transparent">
              {s.titleAccent}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base md:text-lg text-white/75 leading-relaxed">{s.subtitle}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to={s.href}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition-all hover:scale-[1.03] hover:bg-white/90"
            >
              {s.cta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all hover:bg-white/15"
            >
              Learn more
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom HUD: slide controls */}
      <div className="absolute bottom-6 left-1/2 z-20 flex w-[min(92vw,720px)] -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-black/40 px-3 py-2 backdrop-blur-xl">
        <button
          onClick={() => {
            const v = videoRef.current;
            if (!v) return;
            if (playing) v.pause(); else v.play();
            setPlaying(!playing);
          }}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>

        <div className="flex flex-1 items-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className="group relative h-1 flex-1 overflow-hidden rounded-full bg-white/15"
              aria-label={`Go to slide ${i + 1}`}
            >
              <span
                className="absolute inset-y-0 left-0 bg-white transition-all"
                style={{
                  width: i < idx ? "100%" : i === idx ? `${progress}%` : "0%",
                  transition: i === idx ? "none" : "width 400ms ease",
                }}
              />
            </button>
          ))}
        </div>

        <span className="hidden md:block text-[11px] tabular-nums text-white/60">
          {String(idx + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </span>

        <button
          onClick={() => setMuted(m => !m)}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
          aria-label={muted ? "Unmute" : "Mute"}
        >
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute bottom-24 right-8 z-10 hidden flex-col items-center gap-2 lg:flex" style={{ opacity: fade }}>
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">Scroll</span>
        <span className="block h-10 w-px bg-gradient-to-b from-white/60 to-transparent" />
      </div>
    </section>
  );
}
