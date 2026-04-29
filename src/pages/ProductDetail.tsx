import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Heart, ShoppingBag, Star, Truck, Shield, RotateCw, Calculator, MapPin, Check } from "lucide-react";
import { products } from "@/lib/products";
import { useStore, formatINR } from "@/lib/store";
import { ProductCard } from "@/components/ProductCard";
import { Product360Viewer } from "@/components/Product360Viewer";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [activeImg, setActiveImg] = useState(0);
  const [viewMode, setViewMode] = useState<"gallery" | "360">("gallery");
  const [pincode, setPincode] = useState("");
  const [delivery, setDelivery] = useState<string | null>(null);
  const [emiMonths, setEmiMonths] = useState(12);

  useEffect(() => {
    if (product) document.title = `${product.name} — Ashray Electronics`;
  }, [product]);

  if (!product) {
    return (
      <div className="px-6 py-20 text-center">
        <h2 className="font-display font-bold text-2xl mb-2">Product not found</h2>
        <Link to="/products" className="text-primary">Back to shop</Link>
      </div>
    );
  }

  const isWished = wishlist.includes(product.id);
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const images = [product.image, product.hoverImage, product.image];
  const emi = Math.round(product.price / emiMonths);

  const checkPin = () => {
    if (pincode.length === 6) setDelivery(`Delivery by ${new Date(Date.now() + 2 * 86400000).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" })}`);
    else setDelivery("Enter a valid 6-digit pincode");
  };

  const related = products.filter(p => p.id !== product.id && p.category === product.category)
    .concat(products.filter(p => p.id !== product.id && p.category !== product.category))
    .slice(0, 4);

  return (
    <div className="px-6 lg:px-12 py-10">
      <div className="text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-primary">Home</Link> / <Link to="/products" className="hover:text-primary">Shop</Link> / <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <div className="inline-flex p-1 rounded-full bg-muted mb-4 text-sm">
            <button onClick={() => setViewMode("gallery")} className={`px-4 py-1.5 rounded-full font-medium transition-all ${viewMode === "gallery" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"}`}>Gallery</button>
            <button onClick={() => setViewMode("360")} className={`px-4 py-1.5 rounded-full font-medium transition-all ${viewMode === "360" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"}`}>360° View</button>
          </div>

          {viewMode === "360" ? (
            <div className="mb-4"><Product360Viewer fallbackImage={product.image} alt={product.name} /></div>
          ) : (
            <div className="relative aspect-square bg-gradient-to-br from-muted/50 to-secondary/30 rounded-3xl overflow-hidden mb-4 group">
              <img src={images[activeImg]} alt={product.name} className="w-full h-full object-contain p-8 transition-transform duration-500 group-hover:scale-110" />
              {product.badge && <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-bold">{product.badge}</span>}
            </div>
          )}

          <div className="flex gap-3">
            {images.map((img, i) => (
              <button key={i} onClick={() => { setActiveImg(i); setViewMode("gallery"); }} className={`flex-1 aspect-square rounded-2xl overflow-hidden border-2 transition-all ${activeImg === i && viewMode === "gallery" ? "border-primary" : "border-transparent"} bg-muted/30`}>
                <img src={img} alt="" className="w-full h-full object-contain p-2" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">{product.brand}</div>
          <h1 className="font-display font-bold text-3xl md:text-4xl leading-tight">{product.name}</h1>
          <div className="flex items-center gap-3 mt-3">
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-success/10 text-success text-sm font-semibold">
              <Star className="h-3.5 w-3.5 fill-current" /> {product.rating}
            </div>
            <span className="text-sm text-muted-foreground">{product.reviews} reviews</span>
          </div>

          <p className="mt-5 text-muted-foreground leading-relaxed">{product.description}</p>

          <div className="mt-6 p-5 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent border border-primary/10">
            <div className="flex items-baseline gap-3">
              <span className="font-display font-bold text-4xl">{formatINR(product.price)}</span>
              <span className="line-through text-muted-foreground">{formatINR(product.mrp)}</span>
              <span className="px-2 py-0.5 rounded-md bg-primary text-primary-foreground text-xs font-bold">{discount}% OFF</span>
            </div>
            <div className="text-sm text-success font-medium mt-1">You save {formatINR(product.mrp - product.price)}</div>
            {product.stock <= 5 && <div className="text-sm text-primary mt-2 font-medium">⚡ Only {product.stock} left in stock!</div>}
          </div>

          <div className="flex gap-3 mt-6">
            <button onClick={() => addToCart(product)} className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full gradient-brand text-primary-foreground font-medium shadow-glow hover:scale-[1.02] transition-all">
              <ShoppingBag className="h-5 w-5" /> Add to Cart
            </button>
            <button onClick={() => toggleWishlist(product.id)} className={`h-14 w-14 rounded-full border-2 flex items-center justify-center transition-all ${isWished ? "border-primary bg-primary/10 text-primary" : "border-border hover:border-primary"}`}>
              <Heart className={`h-5 w-5 ${isWished ? "fill-primary" : ""}`} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-6 text-xs">
            {[{ I: Truck, t: "Free Delivery" }, { I: Shield, t: "1Yr Warranty" }, { I: RotateCw, t: "7-day Return" }].map((x, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-muted/50">
                <x.I className="h-5 w-5 text-primary" />
                <span className="font-medium text-center">{x.t}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 p-5 rounded-2xl border border-border space-y-4">
            <div>
              <div className="flex items-center gap-2 font-semibold mb-3"><MapPin className="h-4 w-4 text-primary" /> Check Delivery</div>
              <div className="flex gap-2">
                <input value={pincode} onChange={e => setPincode(e.target.value)} maxLength={6} placeholder="Enter pincode" className="flex-1 px-4 py-2.5 rounded-full bg-muted text-sm outline-none" />
                <button onClick={checkPin} className="px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-medium">Check</button>
              </div>
              {delivery && <div className="mt-2 text-sm text-success flex items-center gap-1.5"><Check className="h-4 w-4" />{delivery}</div>}
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex items-center gap-2 font-semibold mb-3"><Calculator className="h-4 w-4 text-primary" /> EMI Calculator</div>
              <div className="flex items-center gap-3">
                <select value={emiMonths} onChange={e => setEmiMonths(+e.target.value)} className="px-4 py-2 rounded-full bg-muted text-sm outline-none">
                  {[3, 6, 9, 12, 18, 24].map(m => <option key={m} value={m}>{m} months</option>)}
                </select>
                <div className="text-sm">
                  <span className="text-muted-foreground">No-cost EMI from </span>
                  <span className="font-display font-bold text-primary">{formatINR(emi)}/mo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="font-display font-bold text-3xl mb-6">You might also like</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>
    </div>
  );
}
