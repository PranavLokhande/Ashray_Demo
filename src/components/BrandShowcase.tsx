import { brands } from "@/lib/products";

export function BrandShowcase() {
  const doubled = [...brands, ...brands];
  return (
    <section className="py-16 overflow-hidden border-y border-border/60 bg-muted/30">
      <div className="px-6 lg:px-12 mb-8 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">Trusted Partners</p>
        <h2 className="font-display font-bold text-3xl md:text-4xl">200+ Premium Brands</h2>
      </div>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-muted/60 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-muted/60 to-transparent z-10 pointer-events-none" />
        <div className="flex gap-12 animate-marquee-reverse w-max items-center">
          {doubled.map((b, i) => (
            <div key={i} className="shrink-0 grayscale hover:grayscale-0 hover:scale-110 transition-all cursor-pointer">
              <span className="font-display font-bold text-3xl text-muted-foreground hover:text-primary transition-colors">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
