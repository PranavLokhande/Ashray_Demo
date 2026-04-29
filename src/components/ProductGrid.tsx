import { Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function ProductGrid({ title, subtitle, items, viewAll = true }: { title: string; subtitle?: string; items: Product[]; viewAll?: boolean }) {
  return (
    <section className="px-6 lg:px-12 py-12">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="font-display font-bold text-3xl md:text-4xl">{title}</h2>
          {subtitle && <p className="text-muted-foreground mt-1">{subtitle}</p>}
        </div>
        {viewAll && (
          <Link to="/products" className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium text-primary group">
            View all <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        )}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {items.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
      </div>
    </section>
  );
}
