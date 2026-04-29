import { Link } from "react-router-dom";
import { useEffect } from "react";
import { Heart } from "lucide-react";
import { useStore } from "@/lib/store";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const items = products.filter(p => wishlist.includes(p.id));

  useEffect(() => { document.title = "Your Wishlist — Ashray Electronics"; }, []);

  return (
    <div className="px-6 lg:px-12 py-10 min-h-[60vh]">
      <div className="flex items-center gap-3 mb-8">
        <Heart className="h-8 w-8 text-primary fill-primary" />
        <h1 className="font-display font-bold text-4xl">Your Wishlist</h1>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20 max-w-md mx-auto">
          <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Heart className="h-10 w-10 text-primary" />
          </div>
          <h2 className="font-display font-bold text-2xl mb-2">No favorites yet</h2>
          <p className="text-muted-foreground mb-6">Tap the heart on products you love to save them here.</p>
          <Link to="/products" className="inline-flex px-7 py-3 rounded-full gradient-brand text-primary-foreground font-medium shadow-glow">Discover products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {items.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      )}
    </div>
  );
}
