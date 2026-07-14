import { useState } from "react";
import { cartActions } from "@/components/site/cart-store";
import { TiltCard } from "@/components/site/TiltCard";
import type { Product } from "@/data/products";
import { ShoppingBag, Plus } from "lucide-react";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const [burst, setBurst] = useState(0);

  const add = () => {
    cartActions.add({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    setBurst((b) => b + 1);
  };

  return (
    <TiltCard
      className="group relative"
      intensity={5}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg glass-card">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-all duration-[900ms] ease-out group-hover:scale-110 group-hover:opacity-0"
        />
        <img
          src={product.hoverImage}
          alt=""
          loading="lazy"
          aria-hidden
          className="absolute inset-0 size-full object-cover opacity-0 scale-110 transition-all duration-[900ms] ease-out group-hover:opacity-100 group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-transparent opacity-80" />

        {product.tag && (
          <div className="absolute top-4 left-4 glass-panel px-3 py-1 text-[9px] tracking-[0.28em] uppercase text-gold rounded-full">
            {product.tag}
          </div>
        )}

        <button
          onClick={add}
          aria-label={`Add ${product.name} to vault`}
          className="absolute bottom-4 right-4 grid place-items-center size-11 rounded-full bg-gold text-obsidian shadow-[0_0_30px] shadow-gold/40 transition-all duration-300 hover:scale-110 hover:bg-ivory active:scale-95"
        >
          <Plus className="size-4" />
          {burst > 0 && (
            <span
              key={burst}
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-gold animate-[glow-pulse_0.7s_ease-out_1]"
            />
          )}
        </button>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="eyebrow mb-1">
            {product.category === "beauty" ? "The Beauty Lab" : product.category === "couture" ? "Couture" : "Accessories"}
          </div>
          <div className="font-display text-xl text-ivory truncate">{product.name}</div>
        </div>
        <div className="text-right">
          <div className="text-gold font-display text-xl">${product.price.toLocaleString()}</div>
        </div>
      </div>
      <div style={{ animationDelay: `${index * 60}ms` }} />
    </TiltCard>
  );
}
