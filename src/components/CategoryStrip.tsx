import { Smartphone, Laptop, Tv, Wind, Refrigerator, Headphones, Watch, Camera, Gamepad2, ChefHat } from "lucide-react";
import { Link } from "react-router-dom";

const items = [
  { name: "Mobiles", Icon: Smartphone },
  { name: "Laptops", Icon: Laptop },
  { name: "TVs", Icon: Tv },
  { name: "ACs", Icon: Wind },
  { name: "Refrigerators", Icon: Refrigerator },
  { name: "Headphones", Icon: Headphones },
  { name: "Smartwatches", Icon: Watch },
  { name: "Cameras", Icon: Camera },
  { name: "Gaming", Icon: Gamepad2 },
  { name: "Kitchen", Icon: ChefHat },
];

export function CategoryStrip() {
  const doubled = [...items, ...items];
  return (
    <section className="py-12 overflow-hidden">
      <div className="px-6 lg:px-12 mb-6 flex justify-between items-end">
        <div>
          <h2 className="font-display font-bold text-3xl md:text-4xl">Shop by Category</h2>
          <p className="text-muted-foreground mt-1">Everything for your modern home</p>
        </div>
      </div>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        <div className="flex gap-5 animate-marquee w-max">
          {doubled.map((c, i) => (
            <Link key={i} to="/products" className="group shrink-0 w-32 md:w-40">
              <div className="aspect-square bg-card rounded-3xl shadow-card flex flex-col items-center justify-center gap-3 hover-lift hover:bg-primary hover:text-primary-foreground transition-colors">
                <c.Icon className="h-9 w-9 transition-transform group-hover:scale-110" strokeWidth={1.5} />
                <span className="text-sm font-medium">{c.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
