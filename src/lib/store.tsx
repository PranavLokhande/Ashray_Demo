import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Product } from "./products";

type CartItem = Product & { qty: number };

type StoreCtx = {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (p: Product) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  toggleWishlist: (id: string) => void;
  cartTotal: number;
};

const Ctx = createContext<StoreCtx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    try {
      const c = localStorage.getItem("ash_cart");
      const w = localStorage.getItem("ash_wish");
      if (c) setCart(JSON.parse(c));
      if (w) setWishlist(JSON.parse(w));
    } catch {}
  }, []);

  useEffect(() => { localStorage.setItem("ash_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("ash_wish", JSON.stringify(wishlist)); }, [wishlist]);

  const addToCart = (p: Product) => {
    setCart(c => {
      const existing = c.find(i => i.id === p.id);
      if (existing) return c.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i);
      return [...c, { ...p, qty: 1 }];
    });
  };
  const removeFromCart = (id: string) => setCart(c => c.filter(i => i.id !== id));
  const updateQty = (id: string, qty: number) =>
    setCart(c => c.map(i => i.id === id ? { ...i, qty: Math.max(1, qty) } : i));
  const toggleWishlist = (id: string) =>
    setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <Ctx.Provider value={{ cart, wishlist, addToCart, removeFromCart, updateQty, toggleWishlist, cartTotal }}>
      {children}
    </Ctx.Provider>
  );
}

export const useStore = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore must be inside StoreProvider");
  return c;
};

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
