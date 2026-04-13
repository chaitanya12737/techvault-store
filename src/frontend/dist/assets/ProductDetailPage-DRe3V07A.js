import { H as useParams, J as useProduct, K as useProductReviews, M as useCart, r as reactExports, S as SAMPLE_PRODUCTS, j as jsxRuntimeExports, N as Package, B as Button, L as Link, O as ShoppingCart, Q as Minus, T as Plus } from "./index-BYyOxG-Z.js";
import { a as StarRating, I as InventoryBadge, P as ProductCard } from "./ProductCard-DT3Serly.js";
import { S as Skeleton } from "./skeleton-Dp4mpsMI.js";
import { u as ue } from "./index-BELkWoqz.js";
import { m as motion } from "./proxy-bYNBd8EI.js";
import { C as CircleCheck } from "./circle-check-YXKgwDpn.js";
import { A as AnimatePresence } from "./index-B9mSTd7q.js";
import { C as ChevronRight } from "./chevron-right-DHjtzlJN.js";
import { T as Truck } from "./truck-BXrBWXlT.js";
import { R as RotateCcw } from "./rotate-ccw-Dlv4c-RH.js";
function Breadcrumb({
  category,
  title
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "nav",
    {
      "aria-label": "Breadcrumb",
      className: "flex items-center gap-1.5 text-sm text-muted-foreground flex-wrap",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-foreground transition-colors-fast", children: "Electronics" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14, className: "shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/products",
            search: {
              category,
              q: void 0,
              sortBy: void 0,
              minPrice: void 0,
              maxPrice: void 0,
              minRating: void 0
            },
            className: "hover:text-foreground transition-colors-fast",
            children: category
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14, className: "shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "text-foreground truncate max-w-[200px] sm:max-w-xs",
            "aria-current": "page",
            children: title
          }
        )
      ]
    }
  );
}
function ImageGallery({ images, title }) {
  const [activeIdx, setActiveIdx] = reactExports.useState(0);
  const [direction, setDirection] = reactExports.useState(0);
  const handleSelect = (idx) => {
    setDirection(idx > activeIdx ? 1 : -1);
    setActiveIdx(idx);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative aspect-square overflow-hidden rounded-xl bg-card border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", custom: direction, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.img,
      {
        src: images[activeIdx] ?? "/assets/images/placeholder.svg",
        alt: `${title} — view ${activeIdx + 1}`,
        className: "absolute inset-0 h-full w-full object-cover",
        custom: direction,
        initial: { opacity: 0, x: direction * 40 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: direction * -40 },
        transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] },
        onError: (e) => {
          e.currentTarget.src = "/assets/images/placeholder.svg";
        }
      },
      activeIdx
    ) }) }),
    images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-2.5 overflow-x-auto scrollbar-thin pb-1",
        role: "tablist",
        "aria-label": "Product images",
        children: images.map((src, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": idx === activeIdx,
            "aria-label": `View image ${idx + 1}`,
            "data-ocid": `thumbnail-${idx}`,
            onClick: () => handleSelect(idx),
            className: `relative h-16 w-16 shrink-0 overflow-hidden rounded-md border-2 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${idx === activeIdx ? "border-primary" : "border-border hover:border-primary/50"}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src,
                alt: "",
                className: "h-full w-full object-cover",
                onError: (e) => {
                  e.currentTarget.src = "/assets/images/placeholder.svg";
                }
              }
            )
          },
          src
        ))
      }
    )
  ] });
}
function QuantitySelector({
  value,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "fieldset",
    {
      className: "inline-flex items-center rounded-lg border border-border overflow-hidden",
      "aria-label": "Quantity",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": "qty-decrement",
            "aria-label": "Decrease quantity",
            onClick: () => onChange(Math.max(1, value - 1)),
            disabled: value <= 1,
            className: "flex h-10 w-10 items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors-fast disabled:opacity-30",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 16 })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "number",
            "data-ocid": "qty-input",
            min: 1,
            max: 10,
            value,
            onChange: (e) => {
              const n = Math.min(
                10,
                Math.max(1, Number.parseInt(e.target.value) || 1)
              );
              onChange(n);
            },
            className: "h-10 w-12 bg-transparent text-center text-sm font-display font-semibold text-foreground focus:outline-none border-x border-border",
            "aria-label": "Quantity value"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": "qty-increment",
            "aria-label": "Increase quantity",
            onClick: () => onChange(Math.min(10, value + 1)),
            disabled: value >= 10,
            className: "flex h-10 w-10 items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors-fast disabled:opacity-30",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 })
          }
        )
      ]
    }
  );
}
function SpecificationsTab({
  specs
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-lg border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("table", { className: "w-full text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: specs.map((spec, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: i % 2 === 0 ? "bg-card" : "bg-muted/30",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-display font-semibold text-muted-foreground w-2/5", children: spec.key }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground", children: spec.value })
      ]
    },
    spec.key
  )) }) }) });
}
function ReviewCard({ review }) {
  const date = new Date(review.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "review-card",
      className: "rounded-lg border border-border bg-card p-5 flex flex-col gap-3",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground text-sm truncate", children: review.authorName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: review.rating, showCount: false, size: "sm" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "time",
            {
              dateTime: new Date(review.createdAt).toISOString(),
              className: "text-xs text-muted-foreground shrink-0",
              children: date
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display font-semibold text-foreground text-sm", children: review.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: review.body })
      ]
    }
  );
}
function ReviewsTab({
  productId,
  reviews
}) {
  const filtered = (reviews ?? []).filter((r) => r.productId === productId);
  if (filtered.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "reviews-empty",
        className: "py-12 text-center text-muted-foreground",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No reviews yet. Be the first to review!" })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-4", children: filtered.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewCard, { review: r }, r.id)) });
}
function ShippingTab() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-5", children: [
    {
      icon: Truck,
      title: "Free Standard Shipping",
      desc: "All orders over $49 qualify for free standard shipping. Estimated delivery: 5–7 business days."
    },
    {
      icon: Package,
      title: "Express Delivery",
      desc: "Need it fast? Choose express shipping at checkout for delivery in 2–3 business days."
    },
    {
      icon: RotateCcw,
      title: "30-Day Returns",
      desc: "Not happy? Return any item within 30 days of delivery for a full refund, no questions asked."
    }
  ].map(({ icon: Icon, title, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: desc })
    ] })
  ] }, title)) });
}
const TABS = ["Specifications", "Reviews", "Shipping"];
function ProductDetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-6xl px-4 py-8 lg:py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-64 mb-8" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square w-full rounded-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2.5", children: [0, 1].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-16 rounded-md" }, i)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-1/2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-28" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-32" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" })
      ] })
    ] })
  ] });
}
function ProductDetailPage() {
  const { productId } = useParams({ from: "/products/$productId" });
  const id = Number.parseInt(productId, 10);
  const { data: product, isLoading } = useProduct(id);
  const { data: allReviews } = useProductReviews(id);
  const { addItem } = useCart();
  const [quantity, setQuantity] = reactExports.useState(1);
  const [activeTab, setActiveTab] = reactExports.useState("Specifications");
  const [addedToCart, setAddedToCart] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (product) document.title = `${product.title} — TechVault`;
    return () => {
      document.title = "TechVault";
    };
  }, [product]);
  const relatedProducts = SAMPLE_PRODUCTS.filter(
    (p) => p.category === (product == null ? void 0 : product.category) && p.id !== id
  ).slice(0, 4);
  const handleAddToCart = () => {
    if (!product) return;
    addItem(product, quantity);
    setAddedToCart(true);
    ue.success(`${product.title} added to cart`, {
      description: `Quantity: ${quantity}`,
      duration: 3500
    });
    setTimeout(() => setAddedToCart(false), 2500);
  };
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(ProductDetailSkeleton, {});
  if (!product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "product-not-found",
        className: "container mx-auto max-w-6xl px-4 py-24 flex flex-col items-center gap-6 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-20 w-20 items-center justify-center rounded-full bg-muted text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 36 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Product not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-sm", children: "This product doesn't exist or may have been removed from our catalog." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "default", "data-ocid": "back-to-products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/products",
              search: {
                q: void 0,
                category: void 0,
                sortBy: void 0,
                minPrice: void 0,
                maxPrice: void 0,
                minRating: void 0
              },
              children: "Browse all products"
            }
          ) })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "product-detail-page", className: "min-h-screen bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-6xl px-4 py-6 lg:py-10 flex flex-col gap-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { category: product.category, title: product.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: -24 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ImageGallery, { images: product.images, title: product.title })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "flex flex-col gap-5",
          initial: { opacity: 0, x: 24 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1], delay: 0.05 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-semibold uppercase tracking-widest text-muted-foreground", children: product.category }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl sm:text-3xl font-display font-bold text-foreground leading-snug", children: product.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StarRating,
                {
                  rating: product.rating.average,
                  count: product.rating.count,
                  size: "md"
                }
              ),
              product.inventoryBadge && /* @__PURE__ */ jsxRuntimeExports.jsx(InventoryBadge, { type: product.inventoryBadge, size: "md" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-3xl sm:text-4xl font-display font-bold text-foreground", children: [
              "$",
              product.price.toLocaleString("en-US", {
                minimumFractionDigits: 2
              })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: product.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `h-2 w-2 rounded-full ${product.inStock ? "bg-success" : "bg-destructive"}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-sm font-display font-semibold ${product.inStock ? "text-success" : "text-destructive"}`,
                  children: product.inStock ? "In Stock" : "Out of Stock"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(QuantitySelector, { value: quantity, onChange: setQuantity }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  "data-ocid": "add-to-cart-btn",
                  size: "lg",
                  disabled: !product.inStock || addedToCart,
                  onClick: handleAddToCart,
                  className: "w-full sm:w-auto flex-1 gap-2.5 font-display font-semibold text-base transition-smooth",
                  "aria-live": "polite",
                  "aria-label": addedToCart ? "Added to cart" : `Add ${product.title} to cart`,
                  children: addedToCart ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 18 }),
                    "Added to Cart"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 18 }),
                    "Add to Cart"
                  ] })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Free shipping on orders over $49 · 30-day returns" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        className: "flex flex-col gap-0",
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex gap-0 border-b border-border overflow-x-auto scrollbar-thin",
              role: "tablist",
              children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": activeTab === tab,
                  "data-ocid": `tab-${tab.toLowerCase()}`,
                  onClick: () => setActiveTab(tab),
                  className: `px-5 py-3.5 text-sm font-display font-semibold whitespace-nowrap border-b-2 transition-colors-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${activeTab === tab ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`,
                  children: tab
                },
                tab
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              role: "tabpanel",
              "aria-label": activeTab,
              className: "py-6",
              initial: { opacity: 0, y: 8 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -8 },
              transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] },
              children: [
                activeTab === "Specifications" && /* @__PURE__ */ jsxRuntimeExports.jsx(SpecificationsTab, { specs: product.specifications }),
                activeTab === "Reviews" && /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewsTab, { productId: product.id, reviews: allReviews }),
                activeTab === "Shipping" && /* @__PURE__ */ jsxRuntimeExports.jsx(ShippingTab, {})
              ]
            },
            activeTab
          ) })
        ]
      }
    ),
    relatedProducts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.section,
      {
        className: "flex flex-col gap-6",
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] },
        "aria-labelledby": "related-heading",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                id: "related-heading",
                className: "text-xl font-display font-bold text-foreground",
                children: "Related Products"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/products",
                search: {
                  category: product.category,
                  q: void 0,
                  sortBy: void 0,
                  minPrice: void 0,
                  maxPrice: void 0,
                  minRating: void 0
                },
                className: "text-sm text-primary hover:text-primary/80 transition-colors-fast font-display font-semibold",
                children: "View all →"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "related-products-carousel",
              className: "flex gap-5 overflow-x-auto scrollbar-thin pb-2 snap-x snap-mandatory",
              children: relatedProducts.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "min-w-[260px] max-w-[280px] snap-start",
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: {
                    duration: 0.3,
                    delay: i * 0.08,
                    ease: [0.4, 0, 0.2, 1]
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product: p })
                },
                p.id
              ))
            }
          )
        ]
      }
    )
  ] }) });
}
export {
  ProductDetailPage as default
};
