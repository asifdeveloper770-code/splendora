import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { TiltCard } from "@/components/site/TiltCard";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/data/products";
import hero from "@/assets/hero.jpg";
import beautyLab from "@/assets/beauty-lab.jpg";
import avantGarde from "@/assets/avant-garde.jpg";
import look1 from "@/assets/look-1.jpg";
import look2 from "@/assets/look-2.jpg";
import look3 from "@/assets/look-3.jpg";
import logo from "@/assets/splendora-logo.png";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <SiteLayout>
      <Hero />
      <CategoryPortal />
      <Marquee />
      <Lookbook />
      <Featured />
      <Newsletter />
    </SiteLayout>
  );
}

function Hero() {
  return (
    <section className="relative -mt-20 min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img src={hero} alt="" className="size-full object-cover object-center opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/40 to-obsidian" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)", mixBlendMode: "screen", opacity: 0.6 }} />
      </div>

      <div className="relative container-lux flex min-h-screen flex-col items-center justify-center text-center pt-24 pb-16">
        <img
          src={logo}
          alt="Splendora Fashion emblem"
          className="mb-8 size-48 md:size-64 object-contain drop-shadow-[0_0_60px_rgba(255,200,120,0.45)] animate-float"
        />

        <div className="animate-reveal-up eyebrow flex items-center gap-3">
          <span className="h-px w-10 bg-gold/60" />
          Haute Couture · Avant-Garde · Beauty
          <span className="h-px w-10 bg-gold/60" />
        </div>

        <h1 className="mt-8 font-display text-[16vw] md:text-[10rem] leading-[0.85] tracking-tight animate-reveal-blur">
          <span className="block shimmer-text">
</span>
          <span className="block text-gradient-rose -mt-4 md:-mt-8">
</span>
        </h1>

        <p
          className="mt-10 max-w-xl text-base md:text-lg text-ivory/80 leading-relaxed animate-reveal-up"
          style={{ animationDelay: "300ms" }}
        >
          Where celestial engineering meets couture. Enter a digital sanctuary
          of infinite prestige — beauty forged in obsidian, dressed in gold.
        </p>

        <Link
          to="/shop"
          className="btn-cosmos btn-cosmos-hover mt-10 animate-reveal-up"
          style={{ animationDelay: "500ms" }}
        >
          Enter the Cosmos of Style
          <ArrowRight className="size-4" />
        </Link>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold/70">
          <span className="text-[9px] tracking-[0.4em] uppercase">Scroll</span>
          <div className="h-14 w-px bg-gradient-to-b from-gold/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}

function CategoryPortal() {
  const cats = [
    { title: "The Beauty Lab", eyebrow: "Cosmic Formulations", copy: "Where science meets ritual. Luxury beauty alchemy crafted for the celestial.", image: beautyLab, to: "/shop" },
    { title: "Avant-Garde Outfits", eyebrow: "Sculptural Couture", copy: "Garments as architecture. Wearable art that defies gravity and convention.", image: avantGarde, to: "/shop" },
  ];
  return (
    <section className="relative py-32">
      <div className="container-lux">
        <div className="mb-16 flex items-end justify-between flex-wrap gap-6">
          <div>
            <div className="eyebrow">Curated Portals</div>
            <h2 className="mt-4 font-display text-5xl md:text-7xl">Two Realms of Splendor</h2>
          </div>
          <Link to="/shop" className="btn-ghost-lux">
            Explore all <ArrowRight className="size-3" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {cats.map((c) => (
            <Link key={c.title} to={c.to} className="group block">
              <TiltCard intensity={6} className="relative overflow-hidden rounded-xl aspect-[4/5]">
                <img
                  src={c.image}
                  alt={c.title}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                     style={{ background: "radial-gradient(ellipse at 50% 60%, oklch(0.72 0.18 5 / 0.35), transparent 60%)" }}/>
                <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
                  <div className="eyebrow">{c.eyebrow}</div>
                  <h3 className="mt-3 font-display text-4xl md:text-5xl text-ivory">{c.title}</h3>
                  <p className="mt-3 text-sm md:text-base text-ivory/75 max-w-md">{c.copy}</p>
                </div>
              </TiltCard>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ["Haute Couture", "Avant-Garde", "Cosmic Beauty", "Limitless Style"];
  return (
    <div className="relative border-y border-gold/15 py-8 overflow-hidden">
      <div className="marquee-track gap-16 whitespace-nowrap text-gold/60">
        {[...Array(3)].map((_, k) => (
          <div key={k} className="flex items-center gap-16">
            {words.map((w) => (
              <span key={w + k} className="flex items-center gap-16 font-display text-4xl md:text-6xl italic">
                {w}
                <Sparkles className="size-5 text-gold" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Lookbook() {
  const looks = [
    { image: look1, title: "Ruby Petal", tag: "Look 01" },
    { image: look2, title: "Golden Reverie", tag: "Look 02" },
    { image: look3, title: "Onyx Rites", tag: "Look 03" },
  ];
  return (
    <section className="py-32">
      <div className="container-lux">
        <div className="eyebrow">Interactive Lookbook</div>
        <h2 className="mt-4 font-display text-5xl md:text-7xl">Curated Looks</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          A drift through the season's most arresting silhouettes.
        </p>
      </div>

      <div className="mt-12 overflow-x-auto pb-6">
        <div className="container-lux flex gap-6 min-w-max">
          {looks.map((l, i) => (
            <TiltCard key={l.title} intensity={4} className="relative w-[75vw] max-w-[420px] aspect-[3/4] overflow-hidden rounded-xl group">
              <img src={l.image} alt={l.title} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6">
                <div className="eyebrow">{l.tag}</div>
                <div className="mt-2 font-display text-3xl text-ivory">{l.title}</div>
              </div>
              <div className="absolute top-6 right-6 size-12 rounded-full glass-panel grid place-items-center text-gold font-display text-lg">
                {String(i + 1).padStart(2, "0")}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section className="py-32">
      <div className="container-lux">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <div>
            <div className="eyebrow">Signature Selection</div>
            <h2 className="mt-4 font-display text-5xl md:text-7xl">Objects of Desire</h2>
          </div>
          <Link to="/shop" className="btn-ghost-lux">
            Enter the boutique <ArrowRight className="size-3" />
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="py-24">
      <div className="container-lux">
        <div className="relative overflow-hidden rounded-2xl glass-panel p-10 md:p-16 text-center">
          <div className="absolute -top-32 -right-32 size-96 rounded-full opacity-40 blur-3xl animate-float"
               style={{ background: "var(--gradient-rose)" }}/>
          <div className="absolute -bottom-32 -left-32 size-96 rounded-full opacity-30 blur-3xl animate-float"
               style={{ background: "var(--gradient-gold)", animationDelay: "2s" }}/>
          <div className="relative">
            <div className="eyebrow">The Splendora Dispatch</div>
            <h3 className="mt-4 font-display text-4xl md:text-6xl text-gradient-gold">Whispers from the Cosmos</h3>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
              Private previews, editorial films, and celestial invitations — delivered in confidence.
            </p>
            <form className="mt-8 flex flex-wrap justify-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your celestial address"
                className="flex-1 min-w-[220px] bg-transparent border border-gold/30 rounded-full px-5 py-3 text-sm text-ivory placeholder:text-muted-foreground focus:border-gold outline-none"
              />
              <button type="button" className="btn-cosmos btn-cosmos-hover">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
