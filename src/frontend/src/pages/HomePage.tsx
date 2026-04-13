import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SAMPLE_PRODUCTS } from "@/hooks/useProducts";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Headphones,
  RotateCcw,
  Shield,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { useRef, useState } from "react";

// Top 8 by rating
const TRENDING = [...SAMPLE_PRODUCTS]
  .sort((a, b) => b.rating.average - a.rating.average)
  .slice(0, 8);

const CATEGORIES = [
  { label: "Smartphones", value: "Smartphones" },
  { label: "Laptops", value: "Laptops" },
  { label: "Headphones", value: "Audio" },
  { label: "Tablets", value: "Tablets" },
  { label: "Cameras", value: "Cameras" },
  { label: "Accessories", value: "Accessories" },
];

const WHY_CHOOSE_US = [
  {
    icon: Shield,
    title: "2-Year Warranty",
    desc: "Every product backed by our comprehensive coverage plan.",
  },
  {
    icon: Truck,
    title: "Free Shipping",
    desc: "No minimums for members. Fast delivery on all orders over $50.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Expert technicians ready to help around the clock.",
  },
  {
    icon: RotateCcw,
    title: "30-Day Returns",
    desc: "Not happy? Return anything hassle-free within 30 days.",
  },
];

export default function HomePage() {
  const trendingRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleScrollToTrending = () => {
    trendingRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <div className="flex flex-col">
      {/* Promo Banner */}
      <div
        data-ocid="promo-banner"
        className="bg-primary text-primary-foreground text-center text-xs sm:text-sm font-display font-semibold py-2.5 px-4 tracking-wide"
      >
        <span className="inline-flex items-center gap-2">
          <Zap size={14} className="shrink-0" aria-hidden="true" />
          FREE SHIPPING on orders over $50 — Limited time offer
          <Zap size={14} className="shrink-0" aria-hidden="true" />
        </span>
      </div>

      {/* Hero */}
      <section
        className="relative flex items-center justify-center min-h-[90vh] overflow-hidden bg-background"
        aria-label="Hero banner"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-tech-bg.dim_1920x800.jpg')",
          }}
          aria-hidden="true"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.11 0 0 / 0.92) 0%, oklch(0.11 0 0 / 0.75) 50%, oklch(0.11 0 0 / 0.88) 100%)",
          }}
          aria-hidden="true"
        />
        {/* Subtle bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32"
          style={{
            background:
              "linear-gradient(to bottom, transparent, oklch(0.11 0 0))",
          }}
          aria-hidden="true"
        />

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 mb-6">
            <Star size={12} className="text-primary fill-primary" />
            <span className="text-xs font-display font-semibold text-primary tracking-widest uppercase">
              Premium Electronics
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold text-foreground leading-[1.08] tracking-tight mb-6">
            The Future of Tech,
            <br />
            <span className="text-gradient-blue">Today.</span>
          </h1>

          <p className="text-base sm:text-xl text-muted-foreground font-body max-w-xl mx-auto mb-10 leading-relaxed">
            Discover the world's most innovative electronics — curated for
            performance, crafted for life.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              variant="default"
              data-ocid="hero-shop-now"
              className="w-full sm:w-auto gap-2 text-base px-8 h-12 shadow-lg"
              onClick={handleScrollToTrending}
            >
              Shop Now
              <ArrowRight size={18} />
            </Button>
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
            >
              <Button
                size="lg"
                variant="outline"
                data-ocid="hero-browse-all"
                className="w-full sm:w-auto text-base px-8 h-12"
              >
                Browse All Products
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 flex items-center justify-center gap-8 sm:gap-16">
            {[
              { value: "10K+", label: "Happy Customers" },
              { value: "500+", label: "Products" },
              { value: "4.8★", label: "Avg. Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl sm:text-3xl font-display font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section
        className="py-10 px-4 bg-card border-b border-border"
        aria-label="Browse categories"
      >
        <div className="max-w-6xl mx-auto">
          <p className="text-xs text-muted-foreground font-display uppercase tracking-widest text-center mb-5">
            Shop by Category
          </p>
          <div
            className="flex flex-wrap justify-center gap-3"
            data-ocid="category-chips"
          >
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.value}
                to="/products"
                search={{
                  category: cat.value,
                  q: undefined,
                  sortBy: undefined,
                  minPrice: undefined,
                  maxPrice: undefined,
                  minRating: undefined,
                }}
                data-ocid={`category-chip-${cat.value.toLowerCase()}`}
                className="inline-flex items-center rounded-full border border-border bg-background px-5 py-2 text-sm font-display font-medium text-foreground transition-smooth hover:border-primary/50 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section
        ref={trendingRef}
        id="trending"
        className="py-16 px-4 bg-background"
        aria-label="Trending products"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs text-primary font-display uppercase tracking-widest mb-1">
                Top Picks
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
                Trending Now
              </h2>
            </div>
            <Link
              to="/products"
              search={{
                q: undefined,
                category: undefined,
                sortBy: "RatingDesc",
                minPrice: undefined,
                maxPrice: undefined,
                minRating: undefined,
              }}
            >
              <Button
                variant="ghost"
                data-ocid="view-all-trending"
                className="gap-2 text-muted-foreground hover:text-primary"
              >
                View All
                <ArrowRight size={16} />
              </Button>
            </Link>
          </div>

          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
            data-ocid="trending-grid"
          >
            {TRENDING.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        className="py-16 px-4 bg-muted/30"
        aria-label="Why choose TechVault"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs text-primary font-display uppercase tracking-widest mb-1">
              Our Promise
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
              Why Choose Us
            </h2>
            <p className="text-muted-foreground mt-3 max-w-md mx-auto">
              We're committed to delivering the best tech buying experience from
              start to finish.
            </p>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            data-ocid="why-choose-grid"
          >
            {WHY_CHOOSE_US.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex flex-col items-center text-center rounded-xl bg-card border border-border p-7 gap-4 transition-smooth hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-display font-semibold text-foreground mb-1">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section
        className="py-16 px-4 bg-card border-t border-border"
        aria-label="Newsletter signup"
        data-ocid="newsletter-section"
      >
        <div className="max-w-xl mx-auto text-center">
          <p className="text-xs text-primary font-display uppercase tracking-widest mb-2">
            Stay in the Loop
          </p>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-3">
            Get Exclusive Deals First
          </h2>
          <p className="text-muted-foreground text-sm mb-8">
            Subscribe to our newsletter for early access to sales, new arrivals,
            and tech news.
          </p>

          {subscribed ? (
            <div
              className="flex flex-col items-center gap-3 rounded-xl border border-primary/30 bg-primary/10 px-8 py-6"
              data-ocid="newsletter-success"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                <Star size={20} className="text-primary fill-primary" />
              </div>
              <p className="font-display font-semibold text-foreground">
                You're on the list!
              </p>
              <p className="text-sm text-muted-foreground">
                Thanks for subscribing. Exclusive deals are heading your way.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3"
              data-ocid="newsletter-form"
            >
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 h-12 text-base"
                aria-label="Email address for newsletter"
                data-ocid="newsletter-email-input"
              />
              <Button
                type="submit"
                size="lg"
                variant="default"
                data-ocid="newsletter-submit"
                className="h-12 px-8 shrink-0"
              >
                Subscribe
              </Button>
            </form>
          )}

          <p className="text-xs text-muted-foreground mt-4">
            No spam ever. Unsubscribe at any time.
          </p>
        </div>
      </section>
    </div>
  );
}
