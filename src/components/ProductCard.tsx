import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Product } from "@/lib/products";
import { useStore, formatINR } from "@/lib/store";
import { useState } from "react";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [flying, setFlying] = useState(false);
  const isWished = wishlist.includes(product.id);
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    setFlying(true);
    addToCart(product);
    setTimeout(() => setFlying(false), 800);
  };

  const badgeColor = {
    Hot: "bg-primary text-primary-foreground",
    New: "bg-foreground text-background",
    Sale: "bg-warning text-foreground",
    Bestseller: "bg-success text-primary-foreground",
  }[product.badge ?? "Hot"];

  return (
    <Link
      to={`/products/${product.id}`}
      className="group block animate-fade-up"
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: "backwards" }}
    >
      <div className="relative bg-card rounded-3xl overflow-hidden shadow-card hover-lift">
        <div className="relative aspect-square bg-gradient-to-br from-muted/50 to-secondary/30 overflow-hidden">
          {product.badge && (
            <span className={`absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${badgeColor}`}>
              {product.badge}
            </span>
          )}
          <button
            onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
            className={`absolute top-3 right-3 z-10 h-9 w-9 rounded-full glass flex items-center justify-center transition-all hover:scale-110 ${isWished ? "text-primary" : ""}`}
          >
            <Heart className={`h-4 w-4 transition-all ${isWished ? "fill-primary scale-110" : ""}`} />
          </button>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-contain p-6 transition-all duration-700 group-hover:scale-110 group-hover:opacity-0"
          />
          <img
            src={product.hoverImage}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-contain p-6 opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-110"
          />
          {product.stock <= 5 && (
            <div className="absolute bottom-3 left-3 right-3 z-10">
              <div className="glass rounded-full px-3 py-1 text-[10px] font-semibold text-primary flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> Only {product.stock} left!
              </div>
            </div>
          )}
        </div>
        <div className="p-4">
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1">{product.brand}</div>
          <h3 className="font-medium text-sm line-clamp-2 min-h-[2.5rem] group-hover:text-primary transition-colors">{product.name}</h3>
          <div className="flex items-center gap-1 mt-1.5 text-xs">
            <Star className="h-3 w-3 fill-warning text-warning" />
            <span className="font-semibold">{product.rating}</span>
            <span className="text-muted-foreground">({product.reviews})</span>
          </div>
          <div className="flex items-end justify-between mt-3">
            <div>
              <div className="font-display font-bold text-lg">{formatINR(product.price)}</div>
              <div className="flex gap-1.5 items-center text-xs">
                <span className="line-through text-muted-foreground">{formatINR(product.mrp)}</span>
                <span className="text-success font-semibold">{discount}% off</span>
              </div>
            </div>
            <button
              onClick={handleAdd}
              className={`h-10 w-10 rounded-full gradient-brand text-primary-foreground flex items-center justify-center shadow-glow hover:scale-110 transition-all ${flying ? "animate-fly-cart" : ""}`}
            >
              <ShoppingBag className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
