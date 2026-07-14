import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-gold/15 bg-obsidian/60">
      <div className="container-lux py-20 grid gap-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display text-4xl shimmer-text tracking-wide">SPLENDORA</div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            A digital sanctuary of infinite prestige. Where celestial
            engineering meets couture — beauty forged in obsidian, dressed
            in gold.
          </p>
          <div className="mt-8 flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid place-items-center size-10 rounded-full border border-gold/25 text-gold hover:bg-gold/10 hover:border-gold/60 transition-all"
                aria-label="social"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="eyebrow">Explore</div>
          <ul className="mt-5 space-y-3 text-sm text-ivory/80">
            {[
              { to: "/shop", label: "The Boutique" },
              { to: "/services", label: "Services" },
              { to: "/story", label: "Our Story" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-gold transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="eyebrow">Coordinates</div>
          <ul className="mt-5 space-y-3 text-sm text-ivory/80">
            <li>mushthaq.mhd@gmail.com</li>
            <li>+971 55 713 3143</li>
            <li className="text-muted-foreground">Dubai · Paris · Milan</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gold/10">
        <div className="container-lux py-6 flex flex-wrap items-center justify-between gap-3 text-[10px] tracking-[0.32em] uppercase text-muted-foreground">
          <span>© {new Date().getFullYear()} Splendora Fashion</span>
          <span>Crafted in the cosmos of style</span>
        </div>
      </div>
    </footer>
  );
}
