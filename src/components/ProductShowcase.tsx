import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import phoneVideo from "@/assets/hero-video-phone.mp4";
import headphonesVideo from "@/assets/hero-video-headphones.mp4";
import laptopVideo from "@/assets/hero-video-laptop.mp4";

const cards = [
  {
    eyebrow: "Smartphones",
    title: "Pro cameras. Pro performance.",
    sub: "iPhone 16 · Galaxy S25 · Pixel 10",
    cta: "Shop phones",
    video: phoneVideo,
    bg: "from-zinc-900 to-black",
    span: "lg:col-span-2 lg:row-span-2",
    text: "text-white",
  },
  {
    eyebrow: "Audio",
    title: "Silence the world.",
    sub: "WH-1000XM6 · AirPods Max",
    cta: "Shop audio",
    video: headphonesVideo,
    bg: "from-neutral-100 to-neutral-300",
    span: "",
    text: "text-black",
  },
  {
    eyebrow: "Laptops",
    title: "Power for pros.",
    sub: "MacBook · ROG · ThinkPad",
    cta: "Shop laptops",
    video: laptopVideo,
    bg: "from-stone-50 to-stone-200",
    span: "",
    text: "text-black",
  },
];

function VideoCard({ card }: { card: (typeof cards)[number] }) {
  const ref = useRef<HTMLVideoElement>(null);

  // Play only when in viewport — saves battery & feels intentional
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <Link
      to="/products"
      className={`group relative overflow-hidden rounded-[1.75rem] md:rounded-[2rem] bg-gradient-to-br ${card.bg} ${card.text} h-full w-full flex flex-col justify-between p-6 md:p-8 lg:p-10 transition-transform duration-500 hover:scale-[1.01]`}
    >
      <video
        ref={ref}
        src={card.video}
        muted
        playsInline
        loop
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

      <div className="relative">
        <div className="text-[11px] uppercase tracking-[0.22em] text-white/80 drop-shadow">
          {card.eyebrow}
        </div>
      </div>

      <div className="relative">
        <h3 className="font-display font-semibold tracking-tight text-3xl md:text-4xl text-white drop-shadow-lg max-w-md">
          {card.title}
        </h3>
        <p className="mt-2 text-sm text-white/85 drop-shadow">{card.sub}</p>
        <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-medium text-black transition-all group-hover:bg-white">
          {card.cta}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}

export function ProductShowcase() {
  return (
    <section className="px-6 lg:px-12 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 lg:mb-14 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-primary font-semibold mb-3">
              The Showcase
            </div>
            <h2 className="font-display font-semibold tracking-[-0.03em] text-4xl md:text-5xl lg:text-6xl leading-[1]">
              Get the newest. <br />
              <span className="text-muted-foreground">Get the iconic.</span>
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-2.5 transition-all"
          >
            View all products <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 gap-4 md:gap-5 lg:h-[640px]">
          <div className="h-[380px] sm:h-[440px] md:h-[460px] md:col-span-2 lg:col-span-2 lg:row-span-2 lg:h-full">
            <VideoCard card={cards[0]} />
          </div>
          <div className="h-[300px] md:h-[220px] lg:h-full">
            <VideoCard card={cards[1]} />
          </div>
          <div className="h-[300px] md:h-[220px] lg:h-full">
            <VideoCard card={cards[2]} />
          </div>
        </div>
      </div>
    </section>
  );
}
