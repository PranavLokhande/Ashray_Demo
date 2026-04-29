import { Gift, Sparkles, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const cards = [
  { icon: Gift, title: "Gift Cards", desc: "From ₹500 to ₹50,000. Instantly delivered.", color: "from-primary/15 to-primary/5", iconColor: "text-primary" },
  { icon: Sparkles, title: "Festival Packs", desc: "Curated bundles for Diwali, weddings & more.", color: "from-warning/15 to-warning/5", iconColor: "text-warning" },
  { icon: Heart, title: "For Loved Ones", desc: "Personalized recommendations by occasion.", color: "from-success/15 to-success/5", iconColor: "text-success" },
];

export function GiftSection() {
  return (
    <section className="px-6 lg:px-12 py-12">
      <div className="text-center mb-10">
        <h2 className="font-display font-bold text-3xl md:text-4xl">Gifts that wow</h2>
        <p className="text-muted-foreground mt-2">Make every moment unforgettable</p>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        {cards.map((c, i) => (
          <Link key={i} to="/products" className={`group bg-gradient-to-br ${c.color} rounded-3xl p-8 hover-lift relative overflow-hidden`}>
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-card/40 blur-2xl group-hover:scale-150 transition-transform duration-700" />
            <c.icon className={`h-10 w-10 ${c.iconColor} mb-4 group-hover:scale-110 transition-transform`} strokeWidth={1.5} />
            <h3 className="font-display font-bold text-2xl mb-2">{c.title}</h3>
            <p className="text-muted-foreground text-sm">{c.desc}</p>
            <div className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary">Explore →</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
