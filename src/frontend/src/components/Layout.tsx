import { Link } from "@tanstack/react-router";
import { Zap } from "lucide-react";
import { Header } from "./Header";
import { MiniCart } from "./MiniCart";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <MiniCart />
      <main className="flex-1 bg-background">{children}</main>
      <footer className="bg-card border-t border-border">
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-7 h-7 rounded-md bg-primary/10 border border-primary/20">
                  <Zap size={14} className="text-primary" />
                </div>
                <span className="font-display font-bold text-base text-foreground">
                  Tech<span className="text-gradient-blue">Vault</span>
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Premium electronics curated for tech enthusiasts. Quality
                products, expert support.
              </p>
            </div>

            {/* Shop */}
            <div className="space-y-3">
              <h4 className="text-xs font-display font-semibold text-foreground uppercase tracking-wider">
                Shop
              </h4>
              <nav className="space-y-2">
                <Link
                  to="/products"
                  search={{
                    q: undefined,
                    category: undefined,
                    sortBy: undefined,
                    minPrice: undefined,
                    maxPrice: undefined,
                    minRating: undefined,
                  }}
                  className="block text-xs text-muted-foreground hover:text-foreground transition-colors-fast"
                >
                  All Products
                </Link>
                <Link
                  to="/products"
                  search={{
                    q: undefined,
                    category: "Laptops",
                    sortBy: undefined,
                    minPrice: undefined,
                    maxPrice: undefined,
                    minRating: undefined,
                  }}
                  className="block text-xs text-muted-foreground hover:text-foreground transition-colors-fast"
                >
                  Laptops
                </Link>
                <Link
                  to="/products"
                  search={{
                    q: undefined,
                    category: "Smartphones",
                    sortBy: undefined,
                    minPrice: undefined,
                    maxPrice: undefined,
                    minRating: undefined,
                  }}
                  className="block text-xs text-muted-foreground hover:text-foreground transition-colors-fast"
                >
                  Smartphones
                </Link>
                <Link
                  to="/products"
                  search={{
                    q: undefined,
                    category: "Audio",
                    sortBy: undefined,
                    minPrice: undefined,
                    maxPrice: undefined,
                    minRating: undefined,
                  }}
                  className="block text-xs text-muted-foreground hover:text-foreground transition-colors-fast"
                >
                  Audio
                </Link>
              </nav>
            </div>

            {/* Account */}
            <div className="space-y-3">
              <h4 className="text-xs font-display font-semibold text-foreground uppercase tracking-wider">
                Account
              </h4>
              <nav className="space-y-2">
                <Link
                  to="/account/login"
                  search={{ returnUrl: undefined }}
                  className="block text-xs text-muted-foreground hover:text-foreground transition-colors-fast"
                >
                  Sign In
                </Link>
                <Link
                  to="/account/signup"
                  className="block text-xs text-muted-foreground hover:text-foreground transition-colors-fast"
                >
                  Create Account
                </Link>
                <Link
                  to="/account/dashboard"
                  className="block text-xs text-muted-foreground hover:text-foreground transition-colors-fast"
                >
                  Dashboard
                </Link>
                <Link
                  to="/account/orders"
                  className="block text-xs text-muted-foreground hover:text-foreground transition-colors-fast"
                >
                  My Orders
                </Link>
              </nav>
            </div>

            {/* Info */}
            <div className="space-y-3">
              <h4 className="text-xs font-display font-semibold text-foreground uppercase tracking-wider">
                Support
              </h4>
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">
                  Free shipping on orders over $99
                </p>
                <p className="text-xs text-muted-foreground">30-day returns</p>
                <p className="text-xs text-muted-foreground">2-year warranty</p>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              © {year} TechVault. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">
              Built with love using{" "}
              <a
                href={utmLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors-fast"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
