import { InventoryBadge } from "@/components/InventoryBadge";
import { ProductCard } from "@/components/ProductCard";
import { StarRating } from "@/components/StarRating";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/hooks/useCart";
import {
  SAMPLE_PRODUCTS,
  useProduct,
  useProductReviews,
} from "@/hooks/useProducts";
import type { Review } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  CheckCircle2,
  ChevronRight,
  Minus,
  Package,
  Plus,
  RotateCcw,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ── Breadcrumb ────────────────────────────────────────────────────────────────
function Breadcrumb({
  category,
  title,
}: {
  category: string;
  title: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-1.5 text-sm text-muted-foreground flex-wrap"
    >
      <Link to="/" className="hover:text-foreground transition-colors-fast">
        Electronics
      </Link>
      <ChevronRight size={14} className="shrink-0" />
      <Link
        to="/products"
        search={{
          category,
          q: undefined,
          sortBy: undefined,
          minPrice: undefined,
          maxPrice: undefined,
          minRating: undefined,
        }}
        className="hover:text-foreground transition-colors-fast"
      >
        {category}
      </Link>
      <ChevronRight size={14} className="shrink-0" />
      <span
        className="text-foreground truncate max-w-[200px] sm:max-w-xs"
        aria-current="page"
      >
        {title}
      </span>
    </nav>
  );
}

// ── Image Gallery ─────────────────────────────────────────────────────────────
function ImageGallery({ images, title }: { images: string[]; title: string }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(0);

  const handleSelect = (idx: number) => {
    setDirection(idx > activeIdx ? 1 : -1);
    setActiveIdx(idx);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div className="relative aspect-square overflow-hidden rounded-xl bg-card border border-border">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.img
            key={activeIdx}
            src={images[activeIdx] ?? "/assets/images/placeholder.svg"}
            alt={`${title} — view ${activeIdx + 1}`}
            className="absolute inset-0 h-full w-full object-cover"
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                "/assets/images/placeholder.svg";
            }}
          />
        </AnimatePresence>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div
          className="flex gap-2.5 overflow-x-auto scrollbar-thin pb-1"
          role="tablist"
          aria-label="Product images"
        >
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              aria-label={`View image ${idx + 1}`}
              data-ocid={`thumbnail-${idx}`}
              onClick={() => handleSelect(idx)}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-md border-2 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                idx === activeIdx
                  ? "border-primary"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <img
                src={src}
                alt=""
                className="h-full w-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "/assets/images/placeholder.svg";
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Quantity Selector ─────────────────────────────────────────────────────────
function QuantitySelector({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <fieldset
      className="inline-flex items-center rounded-lg border border-border overflow-hidden"
      aria-label="Quantity"
    >
      <button
        type="button"
        data-ocid="qty-decrement"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        className="flex h-10 w-10 items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors-fast disabled:opacity-30"
      >
        <Minus size={16} />
      </button>
      <input
        type="number"
        data-ocid="qty-input"
        min={1}
        max={10}
        value={value}
        onChange={(e) => {
          const n = Math.min(
            10,
            Math.max(1, Number.parseInt(e.target.value) || 1),
          );
          onChange(n);
        }}
        className="h-10 w-12 bg-transparent text-center text-sm font-display font-semibold text-foreground focus:outline-none border-x border-border"
        aria-label="Quantity value"
      />
      <button
        type="button"
        data-ocid="qty-increment"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(10, value + 1))}
        disabled={value >= 10}
        className="flex h-10 w-10 items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors-fast disabled:opacity-30"
      >
        <Plus size={16} />
      </button>
    </fieldset>
  );
}

// ── Tab content ───────────────────────────────────────────────────────────────
function SpecificationsTab({
  specs,
}: {
  specs: { key: string; value: string }[];
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <table className="w-full text-sm">
        <tbody>
          {specs.map((spec, i) => (
            <tr
              key={spec.key}
              className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}
            >
              <td className="px-4 py-3 font-display font-semibold text-muted-foreground w-2/5">
                {spec.key}
              </td>
              <td className="px-4 py-3 text-foreground">{spec.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const date = new Date(review.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return (
    <div
      data-ocid="review-card"
      className="rounded-lg border border-border bg-card p-5 flex flex-col gap-3"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1 min-w-0">
          <span className="font-display font-semibold text-foreground text-sm truncate">
            {review.authorName}
          </span>
          <StarRating rating={review.rating} showCount={false} size="sm" />
        </div>
        <time
          dateTime={new Date(review.createdAt).toISOString()}
          className="text-xs text-muted-foreground shrink-0"
        >
          {date}
        </time>
      </div>
      <h4 className="font-display font-semibold text-foreground text-sm">
        {review.title}
      </h4>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {review.body}
      </p>
    </div>
  );
}

function ReviewsTab({
  productId,
  reviews,
}: {
  productId: number;
  reviews: Review[] | undefined;
}) {
  const filtered = (reviews ?? []).filter((r) => r.productId === productId);
  if (filtered.length === 0) {
    return (
      <div
        data-ocid="reviews-empty"
        className="py-12 text-center text-muted-foreground"
      >
        <p className="text-sm">No reviews yet. Be the first to review!</p>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-4">
      {filtered.map((r) => (
        <ReviewCard key={r.id} review={r} />
      ))}
    </div>
  );
}

function ShippingTab() {
  return (
    <div className="flex flex-col gap-5">
      {[
        {
          icon: Truck,
          title: "Free Standard Shipping",
          desc: "All orders over $49 qualify for free standard shipping. Estimated delivery: 5–7 business days.",
        },
        {
          icon: Package,
          title: "Express Delivery",
          desc: "Need it fast? Choose express shipping at checkout for delivery in 2–3 business days.",
        },
        {
          icon: RotateCcw,
          title: "30-Day Returns",
          desc: "Not happy? Return any item within 30 days of delivery for a full refund, no questions asked.",
        },
      ].map(({ icon: Icon, title, desc }) => (
        <div key={title} className="flex gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon size={20} />
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-display font-semibold text-foreground text-sm">
              {title}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

const TABS = ["Specifications", "Reviews", "Shipping"] as const;
type TabId = (typeof TABS)[number];

// ── Skeleton ──────────────────────────────────────────────────────────────────
function ProductDetailSkeleton() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-8 lg:py-12">
      <Skeleton className="h-5 w-64 mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16">
        <div className="flex flex-col gap-4">
          <Skeleton className="aspect-square w-full rounded-xl" />
          <div className="flex gap-2.5">
            {[0, 1].map((i) => (
              <Skeleton key={i} className="h-16 w-16 rounded-md" />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-1/2" />
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function ProductDetailPage() {
  const { productId } = useParams({ from: "/products/$productId" });
  const id = Number.parseInt(productId, 10);

  const { data: product, isLoading } = useProduct(id);
  const { data: allReviews } = useProductReviews(id);
  const { addItem } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<TabId>("Specifications");
  const [addedToCart, setAddedToCart] = useState(false);

  // SEO title
  useEffect(() => {
    if (product) document.title = `${product.title} — TechVault`;
    return () => {
      document.title = "TechVault";
    };
  }, [product]);

  const relatedProducts = SAMPLE_PRODUCTS.filter(
    (p) => p.category === product?.category && p.id !== id,
  ).slice(0, 4);

  const handleAddToCart = () => {
    if (!product) return;
    addItem(product, quantity);
    setAddedToCart(true);
    toast.success(`${product.title} added to cart`, {
      description: `Quantity: ${quantity}`,
      duration: 3500,
    });
    setTimeout(() => setAddedToCart(false), 2500);
  };

  if (isLoading) return <ProductDetailSkeleton />;

  if (!product) {
    return (
      <div
        data-ocid="product-not-found"
        className="container mx-auto max-w-6xl px-4 py-24 flex flex-col items-center gap-6 text-center"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Package size={36} />
        </div>
        <h1 className="text-2xl font-display font-bold text-foreground">
          Product not found
        </h1>
        <p className="text-muted-foreground max-w-sm">
          This product doesn't exist or may have been removed from our catalog.
        </p>
        <Button asChild variant="default" data-ocid="back-to-products">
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
            Browse all products
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div data-ocid="product-detail-page" className="min-h-screen bg-background">
      <div className="container mx-auto max-w-6xl px-4 py-6 lg:py-10 flex flex-col gap-10">
        {/* Breadcrumb */}
        <Breadcrumb category={product.category} title={product.title} />

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16">
          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          >
            <ImageGallery images={product.images} title={product.title} />
          </motion.div>

          {/* Product info */}
          <motion.div
            className="flex flex-col gap-5"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1], delay: 0.05 }}
          >
            <p className="text-xs font-display font-semibold uppercase tracking-widest text-muted-foreground">
              {product.category}
            </p>

            <h1 className="text-2xl sm:text-3xl font-display font-bold text-foreground leading-snug">
              {product.title}
            </h1>

            <div className="flex items-center gap-4 flex-wrap">
              <StarRating
                rating={product.rating.average}
                count={product.rating.count}
                size="md"
              />
              {product.inventoryBadge && (
                <InventoryBadge type={product.inventoryBadge} size="md" />
              )}
            </div>

            <p className="text-3xl sm:text-4xl font-display font-bold text-foreground">
              $
              {product.price.toLocaleString("en-US", {
                minimumFractionDigits: 2,
              })}
            </p>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            {/* Stock status */}
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${product.inStock ? "bg-success" : "bg-destructive"}`}
              />
              <span
                className={`text-sm font-display font-semibold ${product.inStock ? "text-success" : "text-destructive"}`}
              >
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            {/* Divider */}
            <div className="border-t border-border" />

            {/* Quantity + CTA */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <QuantitySelector value={quantity} onChange={setQuantity} />
              <Button
                data-ocid="add-to-cart-btn"
                size="lg"
                disabled={!product.inStock || addedToCart}
                onClick={handleAddToCart}
                className="w-full sm:w-auto flex-1 gap-2.5 font-display font-semibold text-base transition-smooth"
                aria-live="polite"
                aria-label={
                  addedToCart ? "Added to cart" : `Add ${product.title} to cart`
                }
              >
                {addedToCart ? (
                  <>
                    <CheckCircle2 size={18} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart size={18} />
                    Add to Cart
                  </>
                )}
              </Button>
            </div>

            <p className="text-xs text-muted-foreground">
              Free shipping on orders over $49 · 30-day returns
            </p>
          </motion.div>
        </div>

        {/* Tabs section */}
        <motion.div
          className="flex flex-col gap-0"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Tab bar */}
          <div
            className="flex gap-0 border-b border-border overflow-x-auto scrollbar-thin"
            role="tablist"
          >
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                data-ocid={`tab-${tab.toLowerCase()}`}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-3.5 text-sm font-display font-semibold whitespace-nowrap border-b-2 transition-colors-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeTab === tab
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab panels */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              role="tabpanel"
              aria-label={activeTab}
              className="py-6"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            >
              {activeTab === "Specifications" && (
                <SpecificationsTab specs={product.specifications} />
              )}
              {activeTab === "Reviews" && (
                <ReviewsTab productId={product.id} reviews={allReviews} />
              )}
              {activeTab === "Shipping" && <ShippingTab />}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.section
            className="flex flex-col gap-6"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            aria-labelledby="related-heading"
          >
            <div className="flex items-center justify-between gap-4">
              <h2
                id="related-heading"
                className="text-xl font-display font-bold text-foreground"
              >
                Related Products
              </h2>
              <Link
                to="/products"
                search={{
                  category: product.category,
                  q: undefined,
                  sortBy: undefined,
                  minPrice: undefined,
                  maxPrice: undefined,
                  minRating: undefined,
                }}
                className="text-sm text-primary hover:text-primary/80 transition-colors-fast font-display font-semibold"
              >
                View all →
              </Link>
            </div>
            <div
              data-ocid="related-products-carousel"
              className="flex gap-5 overflow-x-auto scrollbar-thin pb-2 snap-x snap-mandatory"
            >
              {relatedProducts.map((p, i) => (
                <motion.div
                  key={p.id}
                  className="min-w-[260px] max-w-[280px] snap-start"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.3,
                    delay: i * 0.08,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                >
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
}
