import { MapPin, Phone, Clock, Navigation } from "lucide-react";

export function StoreLocation() {
  return (
    <section className="px-6 lg:px-12 py-12">
      <div className="grid md:grid-cols-2 gap-8 items-stretch">
        <div className="rounded-3xl overflow-hidden shadow-card aspect-[4/3] md:aspect-auto">
          <iframe
            title="Ashray Electronics Nagpur"
            src="https://www.openstreetmap.org/export/embed.html?bbox=79.07%2C21.13%2C79.10%2C21.16&layer=mapnik&marker=21.1458%2C79.0882"
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4 w-fit">
            <MapPin className="h-3.5 w-3.5" /> Visit Our Flagship Store
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">Right in the heart of Nagpur</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Experience every product hands-on. Talk to certified experts. Walk out with the best deal — guaranteed.
          </p>
          <div className="space-y-3 mb-8">
            <div className="flex items-start gap-3"><MapPin className="h-5 w-5 text-primary mt-0.5" /><span>Sitabuldi Main Road, Nagpur, Maharashtra 440012</span></div>
            <div className="flex items-center gap-3"><Phone className="h-5 w-5 text-primary" /><span>+91 712 234 5678</span></div>
            <div className="flex items-center gap-3"><Clock className="h-5 w-5 text-primary" /><span>Open daily · 10:00 AM – 9:30 PM</span></div>
          </div>
          <a href="https://www.google.com/maps/dir/?api=1&destination=21.1458,79.0882" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 w-fit px-6 py-3 rounded-full gradient-brand text-primary-foreground font-medium shadow-glow hover:scale-105 transition-all">
            <Navigation className="h-4 w-4" /> Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
