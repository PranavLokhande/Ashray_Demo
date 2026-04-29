import { Link } from "react-router-dom";
import { Minus, Plus, X, ShoppingBag, Tag, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useStore, formatINR } from "@/lib/store";

export default function CartPage() {
  const { cart, updateQty, removeFromCart, cartTotal } = useStore();
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState<number>(0);

  useEffect(() => { document.title = "Your Cart — Ashray Electronics"; }, []);

  const apply = () => {
    if (coupon.toUpperCase() === "ASHRAY10") setApplied(0.1);
    else if (coupon.toUpperCase() === "WELCOME") setApplied(0.05);
    else setApplied(0);
  };

  const discount = cartTotal * applied;
  const shipping = cartTotal > 999 ? 0 : 99;
  const grand = cartTotal - discount + shipping;

  if (cart.length === 0) {
    return (
      <div className="px-6 lg:px-12 py-20 text-center max-w-md mx-auto">
        <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="h-10 w-10 text-primary" />
        </div>
        <h1 className="font-display font-bold text-3xl mb-2">Your cart is empty</h1>
        <p className="text-muted-foreground mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="inline-flex px-7 py-3 rounded-full gradient-brand text-primary-foreground font-medium shadow-glow">Start shopping</Link>
      </div>
    );
  }

  return (
    <div className="px-6 lg:px-12 py-10">
      <h1 className="font-display font-bold text-4xl mb-8">Your Cart <span className="text-muted-foreground text-2xl">({cart.length})</span></h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-4 p-4 bg-card rounded-2xl shadow-card animate-fade-up">
              <div className="h-24 w-24 shrink-0 rounded-xl bg-muted overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-muted-foreground uppercase tracking-wider">{item.brand}</div>
                <h3 className="font-medium line-clamp-1">{item.name}</h3>
                <div className="font-display font-bold text-lg mt-1">{formatINR(item.price)}</div>
              </div>
              <div className="flex flex-col items-end justify-between">
                <button onClick={() => removeFromCart(item.id)} className="text-muted-foreground hover:text-primary"><X className="h-4 w-4" /></button>
                <div className="flex items-center gap-1 bg-muted rounded-full p-1">
                  <button onClick={() => updateQty(item.id, item.qty - 1)} className="h-7 w-7 rounded-full bg-card flex items-center justify-center"><Minus className="h-3 w-3" /></button>
                  <span className="w-8 text-center text-sm font-semibold">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} className="h-7 w-7 rounded-full bg-card flex items-center justify-center"><Plus className="h-3 w-3" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:sticky lg:top-28 h-fit space-y-4">
          <div className="p-6 bg-card rounded-3xl shadow-card">
            <h3 className="font-display font-bold text-xl mb-4">Order Summary</h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatINR(cartTotal)}</span></div>
              {applied > 0 && <div className="flex justify-between text-success"><span>Discount ({applied * 100}%)</span><span>−{formatINR(discount)}</span></div>}
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? <span className="text-success">FREE</span> : formatINR(shipping)}</span></div>
              <div className="border-t border-border pt-3 mt-3 flex justify-between font-display font-bold text-lg">
                <span>Total</span><span>{formatINR(grand)}</span>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center gap-2 text-sm font-semibold mb-2"><Tag className="h-4 w-4 text-primary" /> Coupon</div>
              <div className="flex gap-2">
                <input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Try ASHRAY10" className="flex-1 px-4 py-2.5 rounded-full bg-muted text-sm outline-none" />
                <button onClick={apply} className="px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-medium">Apply</button>
              </div>
              {applied > 0 && <div className="text-xs text-success mt-2">✓ Coupon applied — {applied * 100}% off</div>}
            </div>

            <button className="mt-5 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full gradient-brand text-primary-foreground font-medium shadow-glow hover:scale-[1.02] transition-all">
              Checkout Securely <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-xs text-muted-foreground text-center mt-3">Free returns within 7 days · 100% secure checkout</p>
          </div>
        </div>
      </div>
    </div>
  );
}
