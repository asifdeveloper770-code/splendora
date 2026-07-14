import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/Layout";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/data/products";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "The Boutique · Splendora Fashion" },
      { name: "description", content: "Discover avant-garde couture, celestial beauty, and objects of desire from Splendora Fashion." },
      { property: "og:title", content: "The Boutique · Splendora Fashion" },
      { property: "og:description", content: "Avant-garde couture and celestial beauty — the Splendora boutique." },
    ],
  }),
  component: Shop,
});

const filters = [
  { key: "all", label: "All Cosmos" },
  { key: "couture", label: "Couture" },
  { key: "beauty", label: "Beauty Lab" },
  { key: "accessories", label: "Accessories" },
] as const;

function Shop() {
  const [active, setActive] = useState<(typeof filters)[number]["key"]>("all");
  const shown = products.filter((p) => active === "all" || p.category === active);

  return (
    <SiteLayout>
      <section className="relative py-24 border-b border-gold/10">
        <div className="container-lux text-center">
          <div className="eyebrow">The Boutique</div>
          <h1 className="mt-4 font-display text-6xl md:text-8xl text-gradient-gold">Objects of Desire</h1>
          <p className="mt-6 max-w-xl mx-auto text-muted-foreground">
            An asymmetrical matrix of couture, beauty, and accessories — each
            piece an artifact of the Splendora cosmos.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="container-lux">
          <div className="flex flex-wrap gap-3 justify-center mb-14">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setActive(f.key)}
                className={`px-6 py-2 rounded-full text-[11px] tracking-[0.28em] uppercase transition-all ${
                  active === f.key
                    ? "bg-gradient-to-r from-gold to-rose text-obsidian shadow-[0_0_30px] shadow-gold/40"
                    : "border border-gold/25 text-ivory/70 hover:border-gold/60 hover:text-gold"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 auto-rows-auto">
            {shown.map((p, i) => (
              <div
                key={p.id}
                className={`${i % 5 === 0 ? "lg:col-span-1 lg:row-span-1" : ""} animate-reveal-up`}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <ProductCard product={p} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
