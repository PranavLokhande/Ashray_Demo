import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

type Msg = { role: "bot" | "user"; text: string };

const quick = ["Today's deals", "Store hours", "EMI options", "Track order"];

const reply = (q: string): string => {
  const x = q.toLowerCase();
  if (x.includes("deal") || x.includes("offer")) return "🔥 Today's top deal: 55\" QLED TV at 35% off. Plus flat 10% extra on HDFC cards!";
  if (x.includes("store") || x.includes("hour") || x.includes("location")) return "📍 We're at Sitabuldi Main Road, Nagpur. Open daily 10 AM – 9:30 PM.";
  if (x.includes("emi")) return "💳 No-cost EMI from ₹999/mo on all major cards. Up to 24 months tenure available.";
  if (x.includes("track") || x.includes("order")) return "📦 Share your order ID and I'll fetch live status for you.";
  if (x.includes("hi") || x.includes("hello")) return "Hey! 👋 I'm Ashi — your shopping assistant. Ask me about products, deals or our store!";
  return "Got it! Our team will help with that. Try: 'today's deals', 'store hours', or 'EMI options'.";
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "bot", text: "Hey 👋 I'm Ashi! How can I help you today?" }]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs(m => [...m, { role: "user", text }]);
    setInput("");
    setTimeout(() => setMsgs(m => [...m, { role: "bot", text: reply(text) }]), 500);
  };

  return (
    <>
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 right-6 z-[60] h-14 w-14 rounded-full gradient-brand text-primary-foreground shadow-glow flex items-center justify-center hover:scale-110 transition-all animate-pulse-glow"
        aria-label="Open chat"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-[60] w-[calc(100vw-3rem)] max-w-sm h-[520px] bg-card rounded-3xl shadow-lg border border-border flex flex-col overflow-hidden animate-scale-in origin-bottom-right">
          <div className="gradient-brand text-primary-foreground p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-background/20 flex items-center justify-center">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="font-semibold">Ashi · AI Assistant</div>
              <div className="text-xs opacity-80 flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-success" /> Online now</div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-muted/30">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm animate-fade-up ${m.role === "user" ? "gradient-brand text-primary-foreground rounded-br-sm" : "bg-card border border-border rounded-bl-sm"}`}>
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="p-3 border-t border-border">
            <div className="flex gap-1.5 mb-2 overflow-x-auto scrollbar-hide">
              {quick.map(q => (
                <button key={q} onClick={() => send(q)} className="shrink-0 px-3 py-1 rounded-full bg-muted text-xs hover:bg-primary hover:text-primary-foreground transition-colors">
                  {q}
                </button>
              ))}
            </div>
            <form onSubmit={e => { e.preventDefault(); send(input); }} className="flex gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2.5 rounded-full bg-muted text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <button type="submit" className="h-10 w-10 rounded-full gradient-brand text-primary-foreground flex items-center justify-center hover:scale-110 transition-all shrink-0">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
