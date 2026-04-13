import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, Z as Zap, B as Button, A as ArrowRight, L as Link, I as Input, S as SAMPLE_PRODUCTS } from "./index-BYyOxG-Z.js";
import { S as Star, P as ProductCard } from "./ProductCard-DT3Serly.js";
import { T as Truck } from "./truck-BXrBWXlT.js";
import { R as RotateCcw } from "./rotate-ccw-Dlv4c-RH.js";
import "./index-BELkWoqz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      key: "1xhozi"
    }
  ]
];
const Headphones = createLucideIcon("headphones", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode);
const TRENDING = [...SAMPLE_PRODUCTS].sort((a, b) => b.rating.average - a.rating.average).slice(0, 8);
const CATEGORIES = [
  { label: "Smartphones", value: "Smartphones" },
  { label: "Laptops", value: "Laptops" },
  { label: "Headphones", value: "Audio" },
  { label: "Tablets", value: "Tablets" },
  { label: "Cameras", value: "Cameras" },
  { label: "Accessories", value: "Accessories" }
];
const WHY_CHOOSE_US = [
  {
    icon: Shield,
    title: "2-Year Warranty",
    desc: "Every product backed by our comprehensive coverage plan."
  },
  {
    icon: Truck,
    title: "Free Shipping",
    desc: "No minimums for members. Fast delivery on all orders over $50."
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Expert technicians ready to help around the clock."
  },
  {
    icon: RotateCcw,
    title: "30-Day Returns",
    desc: "Not happy? Return anything hassle-free within 30 days."
  }
];
function HomePage() {
  const trendingRef = reactExports.useRef(null);
  const [email, setEmail] = reactExports.useState("");
  const [subscribed, setSubscribed] = reactExports.useState(false);
  const handleScrollToTrending = () => {
    var _a;
    (_a = trendingRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  };
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "promo-banner",
        className: "bg-primary text-primary-foreground text-center text-xs sm:text-sm font-display font-semibold py-2.5 px-4 tracking-wide",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 14, className: "shrink-0", "aria-hidden": "true" }),
          "FREE SHIPPING on orders over $50 — Limited time offer",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 14, className: "shrink-0", "aria-hidden": "true" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative flex items-center justify-center min-h-[90vh] overflow-hidden bg-background",
        "aria-label": "Hero banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 bg-cover bg-center bg-no-repeat",
              style: {
                backgroundImage: "url('/assets/generated/hero-tech-bg.dim_1920x800.jpg')"
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0",
              style: {
                background: "linear-gradient(135deg, oklch(0.11 0 0 / 0.92) 0%, oklch(0.11 0 0 / 0.75) 50%, oklch(0.11 0 0 / 0.88) 100%)"
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-0 left-0 right-0 h-32",
              style: {
                background: "linear-gradient(to bottom, transparent, oklch(0.11 0 0))"
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-4xl mx-auto px-6 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 12, className: "text-primary fill-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display font-semibold text-primary tracking-widest uppercase", children: "Premium Electronics" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-4xl sm:text-6xl lg:text-7xl font-display font-bold text-foreground leading-[1.08] tracking-tight mb-6", children: [
              "The Future of Tech,",
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-blue", children: "Today." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base sm:text-xl text-muted-foreground font-body max-w-xl mx-auto mb-10 leading-relaxed", children: "Discover the world's most innovative electronics — curated for performance, crafted for life." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  variant: "default",
                  "data-ocid": "hero-shop-now",
                  className: "w-full sm:w-auto gap-2 text-base px-8 h-12 shadow-lg",
                  onClick: handleScrollToTrending,
                  children: [
                    "Shop Now",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18 })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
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
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "lg",
                      variant: "outline",
                      "data-ocid": "hero-browse-all",
                      className: "w-full sm:w-auto text-base px-8 h-12",
                      children: "Browse All Products"
                    }
                  )
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 flex items-center justify-center gap-8 sm:gap-16", children: [
              { value: "10K+", label: "Happy Customers" },
              { value: "500+", label: "Products" },
              { value: "4.8★", label: "Avg. Rating" }
            ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl sm:text-3xl font-display font-bold text-foreground", children: stat.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs sm:text-sm text-muted-foreground mt-0.5", children: stat.label })
            ] }, stat.label)) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-10 px-4 bg-card border-b border-border",
        "aria-label": "Browse categories",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-display uppercase tracking-widest text-center mb-5", children: "Shop by Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex flex-wrap justify-center gap-3",
              "data-ocid": "category-chips",
              children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/products",
                  search: {
                    category: cat.value,
                    q: void 0,
                    sortBy: void 0,
                    minPrice: void 0,
                    maxPrice: void 0,
                    minRating: void 0
                  },
                  "data-ocid": `category-chip-${cat.value.toLowerCase()}`,
                  className: "inline-flex items-center rounded-full border border-border bg-background px-5 py-2 text-sm font-display font-medium text-foreground transition-smooth hover:border-primary/50 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  children: cat.label
                },
                cat.value
              ))
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        ref: trendingRef,
        id: "trending",
        className: "py-16 px-4 bg-background",
        "aria-label": "Trending products",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary font-display uppercase tracking-widest mb-1", children: "Top Picks" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl sm:text-4xl font-display font-bold text-foreground", children: "Trending Now" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/products",
                search: {
                  q: void 0,
                  category: void 0,
                  sortBy: "RatingDesc",
                  minPrice: void 0,
                  maxPrice: void 0,
                  minRating: void 0
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "ghost",
                    "data-ocid": "view-all-trending",
                    className: "gap-2 text-muted-foreground hover:text-primary",
                    children: [
                      "View All",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
                    ]
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6",
              "data-ocid": "trending-grid",
              children: TRENDING.map((product) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product }, product.id))
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 px-4 bg-muted/30",
        "aria-label": "Why choose TechVault",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary font-display uppercase tracking-widest mb-1", children: "Our Promise" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl sm:text-4xl font-display font-bold text-foreground", children: "Why Choose Us" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-3 max-w-md mx-auto", children: "We're committed to delivering the best tech buying experience from start to finish." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
              "data-ocid": "why-choose-grid",
              children: WHY_CHOOSE_US.map(({ icon: Icon, title, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center text-center rounded-xl bg-card border border-border p-7 gap-4 transition-smooth hover:border-primary/30 hover:shadow-md",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 24, "aria-hidden": "true" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-display font-semibold text-foreground mb-1", children: title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: desc })
                    ] })
                  ]
                },
                title
              ))
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 px-4 bg-card border-t border-border",
        "aria-label": "Newsletter signup",
        "data-ocid": "newsletter-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary font-display uppercase tracking-widest mb-2", children: "Stay in the Loop" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl sm:text-3xl font-display font-bold text-foreground mb-3", children: "Get Exclusive Deals First" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-8", children: "Subscribe to our newsletter for early access to sales, new arrivals, and tech news." }),
          subscribed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center gap-3 rounded-xl border border-primary/30 bg-primary/10 px-8 py-6",
              "data-ocid": "newsletter-success",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-full bg-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 20, className: "text-primary fill-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "You're on the list!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Thanks for subscribing. Exclusive deals are heading your way." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handleSubscribe,
              className: "flex flex-col sm:flex-row gap-3",
              "data-ocid": "newsletter-form",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "email",
                    placeholder: "Enter your email address",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    required: true,
                    className: "flex-1 h-12 text-base",
                    "aria-label": "Email address for newsletter",
                    "data-ocid": "newsletter-email-input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    size: "lg",
                    variant: "default",
                    "data-ocid": "newsletter-submit",
                    className: "h-12 px-8 shrink-0",
                    children: "Subscribe"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-4", children: "No spam ever. Unsubscribe at any time." })
        ] })
      }
    )
  ] });
}
export {
  HomePage as default
};
