import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Zap, ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import { formatINR } from "@/lib/store";

function useCountdown() {
  const target = new Date();
  target.setHours(23, 59, 59, 999);
  const [t, setT] = useState(target.getTime() - Date.now());
  useEffect(() => {
    const i = setInterval(() => setT(target.getTime() - Date.now()), 1000);
    return () => clearInterval(i);
  }, []);
  const h = Math.max(0, Math.floor(t / 3.6e6));
  const m = Math.max(0, Math.floor((t % 3.6e6) / 6e4));
  const s = Math.max(0, Math.floor((t % 6e4) / 1000));
  return { h, m, s };
}

export function DealOfTheDay() {
  const deal = products[3]; // TV
  const { h, m, s } = useCountdown();
  const discount = Math.round(((deal.mrp - deal.price) / deal.mrp) * 100);

  return (
    <section className="px-6 lg:px-12 py-12">
      <div className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-foreground to-foreground/90 text-background p-8 md:p-12">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full gradient-brand blur-3xl opacity-30" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-primary blur-3xl opacity-20" />
        <div className="relative grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-bold mb-5 animate-pulse-glow">
              <Zap className="h-3.5 w-3.5 fill-current" /> DEAL OF THE DAY
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl leading-tight">{deal.name}</h2>
            <p className="mt-3 text-background/70 max-w-md">{deal.description}</p>
            <div className="flex items-baseline gap-3 mt-6">
              <span className="font-display font-bold text-4xl md:text-5xl">{formatINR(deal.price)}</span>
              <span className="line-through text-background/50">{formatINR(deal.mrp)}</span>
              <span className="px-2 py-0.5 rounded-md bg-primary text-primary-foreground text-xs font-bold">{discount}% OFF</span>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 max-w-xs">
              {[
                { v: h, l: "Hours" },
                { v: m, l: "Minutes" },
                { v: s, l: "Seconds" },
              ].map((x, i) => (
                <div key={i} className="glass !bg-background/10 !border-background/20 rounded-2xl p-3 text-center">
                  <div className="font-display font-bold text-3xl tabular-nums">{String(x.v).padStart(2, "0")}</div>
                  <div className="text-[10px] uppercase tracking-wider text-background/60">{x.l}</div>
                </div>
              ))}
            </div>

            <Link to={`/products/${deal.id}`} className="inline-flex items-center gap-2 mt-8 px-7 py-3.5 rounded-full bg-background text-foreground font-medium hover:bg-primary hover:text-primary-foreground transition-all group">
              Grab the Deal <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-primary/30 blur-3xl" />
            <img src={deal.image} alt={deal.name} className="relative w-full max-w-md mx-auto animate-float" />
          </div>
        </div>
      </div>
    </section>
  );
}
