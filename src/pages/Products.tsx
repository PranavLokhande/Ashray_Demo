import { useState, useMemo, useEffect } from "react";
import { ProductCard } from "@/components/ProductCard";
import { products, categories } from "@/lib/products";
import { SlidersHorizontal } from "lucide-react";

export default function ProductsPage() {
  const [active, setActive] = useState<string>("All");
  const [sort, setSort] = useState("popular");

  useEffect(() => { document.title = "Shop All Electronics — Ashray Electronics"; }, []);

  const filtered = useMemo(() => {
    let list = active === "All" ? products : products.filter(p => p.category === active);
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [active, sort]);

  const cats = ["All", ...categories.map(c => c.name).filter(c => products.some(p => p.category === c))];

  return (
    <div className="px-6 lg:px-12 py-10">
      <div className="mb-8">
        <h1 className="font-display font-bold text-4xl md:text-5xl">Shop All</h1>
        <p className="text-muted-foreground mt-1">{filtered.length} products from premium brands</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6 overflow-x-auto scrollbar-hide">
        {cats.map(c => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${active === c ? "gradient-brand text-primary-foreground shadow-glow" : "bg-muted hover:bg-secondary"}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <SlidersHorizontal className="h-4 w-4" /> Sort
        </div>
        <select value={sort} onChange={e => setSort(e.target.value)} className="px-4 py-2 rounded-full bg-card border border-border text-sm outline-none">
          <option value="popular">Most Popular</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
      </div>
    </div>
  );
}
