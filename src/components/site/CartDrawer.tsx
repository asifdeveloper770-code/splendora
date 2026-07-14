import { X, Minus, Plus, Sparkles } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { cartActions, useCart } from "./cart-store";

export function CartDrawer() {
  const items = useCart((s) => s.items);
  const open = useCart((s) => s.open);
  const total = items.reduce((n, i) => n + i.price * i.qty, 0);
  const navigate = useNavigate();

  const handleCheckout = () => {
    const order = cartActions.checkout();
    if (order) {
      navigate({ to: "/orders" });
    }
  };

  return (
    <>
      <div
        onClick={cartActions.close}
        className={`fixed inset-0 z-[60] bg-obsidian/70 backdrop-blur-sm transition-opacity duration-500 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />
      <aside
        className={`fixed right-0 top-0 z-[70] h-full w-full max-w-md glass-panel transition-transform duration-500 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between p-6 border-b border-gold/15">
            <div>
              <div className="eyebrow">Cosmic Vault</div>
              <div className="font-display text-2xl text-ivory">Your Selections</div>
            </div>
            <button onClick={cartActions.close} className="text-ivory/70 hover:text-gold">
              <X className="size-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {items.length === 0 && (
              <div className="mt-24 text-center">
                <Sparkles className="mx-auto size-8 text-gold animate-glow-pulse" />
                <p className="mt-4 text-muted-foreground text-sm">
                  Your vault awaits its first constellation.
                </p>
              </div>
            )}
            {items.map((i) => (
              <div key={i.id} className="flex gap-4 glass-card rounded-lg p-3">
                <img src={i.image} alt={i.name} className="size-20 object-cover rounded" />
                <div className="flex-1 min-w-0">
                  <div className="font-display text-lg text-ivory truncate">{i.name}</div>
                  <div className="text-gold text-sm">${i.price.toLocaleString()}</div>
                  <div className="mt-2 inline-flex items-center gap-2 border border-gold/25 rounded-full px-2 py-1">
                    <button onClick={() => cartActions.setQty(i.id, i.qty - 1)} className="text-ivory/70 hover:text-gold">
                      <Minus className="size-3" />
                    </button>
                    <span className="text-xs w-5 text-center">{i.qty}</span>
                    <button onClick={() => cartActions.setQty(i.id, i.qty + 1)} className="text-ivory/70 hover:text-gold">
                      <Plus className="size-3" />
                    </button>
                  </div>
                </div>
                <button onClick={() => cartActions.remove(i.id)} className="text-ivory/40 hover:text-rose">
                  <X className="size-4" />
                </button>
              </div>
            ))}
          </div>

          {items.length > 0 && (
            <div className="border-t border-gold/15 p-6 space-y-5">
              <CheckoutTrack />
              <div className="flex items-center justify-between text-sm">
                <span className="eyebrow">Total</span>
                <span className="font-display text-2xl text-gradient-gold">
                  ${total.toLocaleString()}
                </span>
              </div>
              <button onClick={handleCheckout} className="btn-cosmos btn-cosmos-hover w-full">
                Place Order
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

function CheckoutTrack() {
  const steps = ["Vault", "Details", "Payment", "Delivery"];
  return (
    <div>
      <div className="flex justify-between mb-2">
        {steps.map((s, i) => (
          <div key={s} className="flex-1 text-center">
            <div
              className={`mx-auto size-2 rounded-full ${
                i === 0 ? "bg-gold shadow-[0_0_12px] shadow-gold" : "bg-ivory/20"
              }`}
            />
            <div className="mt-1 text-[9px] tracking-[0.2em] uppercase text-muted-foreground">
              {s}
            </div>
          </div>
        ))}
      </div>
      <div className="h-px bg-gradient-to-r from-gold via-rose to-transparent" />
    </div>
  );
}
