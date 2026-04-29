import { Link } from "react-router-dom";
import { Instagram, Facebook, MessageCircle, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 bg-gradient-to-b from-background to-muted/40 border-t border-border/60">
      <div className="px-6 lg:px-12 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-10 w-10 rounded-xl gradient-brand flex items-center justify-center shadow-glow">
              <span className="text-primary-foreground font-bold text-lg">A</span>
            </div>
            <div>
              <div className="font-display font-bold text-xl">Ashray</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground -mt-0.5">Electronics</div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
            Nagpur's most trusted multibrand electronics destination since 2005. Premium products, expert advice, unmatched service.
          </p>
          <div className="flex gap-2">
            {[Instagram, Facebook, MessageCircle].map((Icon, i) => (
              <a key={i} href="#" className="h-10 w-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all hover:scale-110">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Shop</h4>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/products" className="hover:text-primary transition-colors">All Products</Link></li>
            <li><Link to="/products" className="hover:text-primary transition-colors">Mobiles & Tablets</Link></li>
            <li><Link to="/products" className="hover:text-primary transition-colors">Laptops</Link></li>
            <li><Link to="/products" className="hover:text-primary transition-colors">Home Appliances</Link></li>
            <li><Link to="/products" className="hover:text-primary transition-colors">Gift Cards</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Reach Us</h4>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" /> Sitabuldi Main Road, Nagpur 440012</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +91 712 234 5678</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> care@ashrayelectronics.in</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Stay in the loop</h4>
          <p className="text-sm text-muted-foreground mb-3">Get exclusive deals & launch alerts.</p>
          <form className="flex gap-2" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="your@email.com" className="flex-1 px-4 py-2.5 rounded-full bg-card border border-border text-sm outline-none focus:border-primary" />
            <button className="px-5 py-2.5 rounded-full gradient-brand text-primary-foreground text-sm font-medium hover:shadow-glow transition-all">Join</button>
          </form>
        </div>
      </div>
      <div className="px-6 lg:px-12 py-5 border-t border-border/60 flex flex-col md:flex-row justify-between text-xs text-muted-foreground">
        <p>© 2026 Ashray Electronics. All rights reserved.</p>
        <div className="flex gap-5 mt-2 md:mt-0">
          <a href="#" className="hover:text-primary">Privacy</a>
          <a href="#" className="hover:text-primary">Terms</a>
          <a href="#" className="hover:text-primary">Returns</a>
        </div>
      </div>
    </footer>
  );
}
