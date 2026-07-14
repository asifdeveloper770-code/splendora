import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ShoppingBag, Heart, Search, Menu, X } from "lucide-react";
import { useCart } from "./cart-store";
import logo from "@/assets/splendora-logo.png";

const nav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/services", label: "Services" },
  { to: "/story", label: "Story" },
  { to: "/orders", label: "Orders" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header({ onOpenCart }: { onOpenCart: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const count = useCart((s) => s.items.reduce((n, i) => n + i.qty, 0));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-obsidian/70 backdrop-blur-xl border-b border-gold/20"
          : "bg-transparent"
      }`}
    >
      <div className="container-lux flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="Splendora"
            className="size-14 rounded-full object-contain bg-ivory/5 p-1 ring-1 ring-gold/30 transition-transform duration-500 group-hover:rotate-6"
          />
          <span className="font-display text-2xl tracking-widest shimmer-text">
</span>
          <span className="text-gold text-[10px] tracking-[0.4em] uppercase hidden sm:inline">
            Fashion
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="relative text-[11px] tracking-[0.32em] uppercase text-ivory/80 hover:text-gold transition-colors duration-300"
              activeProps={{ className: "!text-gold" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden md:inline-flex text-ivory/80 hover:text-gold transition-colors" aria-label="Search">
            <Search className="size-4" />
          </button>
          <button className="hidden md:inline-flex text-ivory/80 hover:text-gold transition-colors" aria-label="Wishlist">
            <Heart className="size-4" />
          </button>
          <button
            onClick={onOpenCart}
            className="relative text-ivory/80 hover:text-gold transition-colors"
            aria-label="Open cart"
          >
            <ShoppingBag className="size-5" />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 grid place-items-center size-4 rounded-full bg-rose text-[9px] font-medium text-obsidian">
                {count}
              </span>
            )}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden text-ivory/90"
            aria-label="Menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-gold/15 bg-obsidian/95 backdrop-blur-xl">
          <nav className="container-lux flex flex-col py-6 gap-5">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="text-xs tracking-[0.32em] uppercase text-ivory/85 hover:text-gold"
                activeProps={{ className: "!text-gold" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
