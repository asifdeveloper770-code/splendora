import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";
import { cartActions } from "./cart-store";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header onOpenCart={cartActions.open} />
      <main className="pt-20">{children}</main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
