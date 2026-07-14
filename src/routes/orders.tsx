import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Package } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { useCart } from "@/components/site/cart-store";

export const Route = createFileRoute("/orders")({
  head: () => ({
    meta: [
      { title: "Order History — Splendora Fashion" },
      { name: "description", content: "Revisit your Splendora acquisitions — a private archive of your celestial selections." },
    ],
  }),
  component: OrdersPage,
});

function OrdersPage() {
  const orders = useCart((s) => s.orders);

  return (
    <SiteLayout>
      <section className="container-lux py-24">
        <div className="eyebrow">The Cosmic Archive</div>
        <h1 className="mt-4 font-display text-5xl md:text-7xl text-gradient-gold">Order History</h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          A private record of every constellation you've claimed from the Splendora vault.
        </p>

        {orders.length === 0 ? (
          <div className="mt-20 glass-panel rounded-2xl p-16 text-center">
            <Sparkles className="mx-auto size-10 text-gold animate-glow-pulse" />
            <h2 className="mt-6 font-display text-3xl text-ivory">The archive is still forming</h2>
            <p className="mt-3 text-muted-foreground text-sm max-w-md mx-auto">
              Your future acquisitions will appear here — luminous, timestamped, forever remembered.
            </p>
            <Link to="/shop" className="btn-cosmos btn-cosmos-hover mt-8 inline-flex">
              Enter the boutique
            </Link>
          </div>
        ) : (
          <div className="mt-14 space-y-6">
            {orders.map((o) => (
              <article key={o.id} className="glass-card rounded-xl p-6 md:p-8">
                <header className="flex flex-wrap items-start justify-between gap-4 border-b border-gold/15 pb-5">
                  <div>
                    <div className="eyebrow flex items-center gap-2">
                      <Package className="size-3 text-gold" /> Order {o.id}
                    </div>
                    <div className="mt-2 text-xs tracking-widest uppercase text-muted-foreground">
                      {new Date(o.placedAt).toLocaleString(undefined, {
                        dateStyle: "long",
                        timeStyle: "short",
                      })}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="eyebrow">Total</div>
                    <div className="font-display text-3xl text-gradient-gold">
                      ${o.total.toLocaleString()}
                    </div>
                  </div>
                </header>

                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {o.items.map((i) => (
                    <li key={i.id} className="flex gap-4">
                      <img src={i.image} alt={i.name} className="size-20 object-cover rounded-lg" />
                      <div className="min-w-0">
                        <div className="font-display text-lg text-ivory truncate">{i.name}</div>
                        <div className="text-gold text-sm">${i.price.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground mt-1">Qty · {i.qty}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
