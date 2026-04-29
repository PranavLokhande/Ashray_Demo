import { Link, useLocation } from "react-router-dom";
import { Heart, ShoppingBag, Search, MapPin, Menu, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { useState, useEffect } from "react";

export function Header() {
  const { cart, wishlist } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const path = useLocation().pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [path]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const nav = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Shop" },
    { to: "/wishlist", label: "Wishlist" },
    { to: "/store", label: "Store" },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? "glass shadow-card" : "bg-background/80 backdrop-blur-sm"}`}>
      <div className="hidden md:flex items-center justify-between px-6 lg:px-12 py-2 text-xs text-muted-foreground border-b border-border/40">
        <div className="flex items-center gap-1.5"><MapPin className="h-3 w-3 text-primary" /> Deliver to Nagpur 440001</div>
        <div className="flex gap-5">
          <span>Free shipping over ₹999</span>
          <span>EMI from ₹999/mo</span>
          <span>24×7 Support</span>
        </div>
      </div>
      <div className="flex items-center justify-between px-4 md:px-6 lg:px-12 py-4 gap-6">
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <div className="h-9 w-9 rounded-xl gradient-brand flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
            <span className="text-primary-foreground font-bold text-lg">A</span>
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-lg tracking-tight">Ashray</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground -mt-0.5">Electronics</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-5 lg:gap-8">
          {nav.map(n => (
            <Link key={n.to} to={n.to} className="text-sm font-medium relative group whitespace-nowrap">
              {n.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </nav>

        <div className="flex-1 max-w-xl hidden lg:block">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for products, brands..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-muted border border-transparent focus:border-primary focus:bg-card outline-none transition-all text-sm"
            />
          </div>
        </div>

        <div className="flex items-center gap-1 md:gap-2 shrink-0">
          <Link to="/wishlist" className="relative p-2.5 rounded-full hover:bg-muted transition-colors">
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-5 w-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center animate-scale-in">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative p-2.5 rounded-full hover:bg-muted transition-colors" id="cart-icon">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-5 w-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center animate-scale-in">
                {cartCount}
              </span>
            )}
          </Link>
          <button className="md:hidden p-2.5 rounded-full hover:bg-muted transition-colors" onClick={() => setMobileOpen(o => !o)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border/40 px-4 py-4 animate-fade-up">
          <div className="relative mb-3">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input type="text" placeholder="Search..." className="w-full pl-11 pr-4 py-2.5 rounded-full bg-muted text-sm" />
          </div>
          <div className="flex flex-col">
            {nav.map(n => (
              <Link key={n.to} to={n.to} className="py-3 border-b border-border/40 font-medium">{n.label}</Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
