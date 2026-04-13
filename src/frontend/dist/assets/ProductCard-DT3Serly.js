import { c as createLucideIcon, j as jsxRuntimeExports, M as useCart, L as Link, B as Button, O as ShoppingCart } from "./index-BYyOxG-Z.js";
import { u as ue } from "./index-BELkWoqz.js";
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
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
const BADGE_CONFIG = {
  NewArrival: { label: "New Arrival", className: "badge-new" },
  BestSeller: { label: "Best Seller", className: "badge-bestseller" },
  LowStock: { label: "Low Stock", className: "badge-low" }
};
function InventoryBadge({ type, size = "sm" }) {
  const config = BADGE_CONFIG[type];
  const sizeClass = size === "sm" ? "text-[10px] px-2 py-0.5" : "text-xs px-2.5 py-1";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      "data-ocid": `badge-${type.toLowerCase()}`,
      className: `inline-flex items-center rounded-full font-display font-semibold tracking-wide uppercase ${sizeClass} ${config.className}`,
      children: config.label
    }
  );
}
function StarRating({
  rating,
  count,
  size = "sm",
  showCount = true
}) {
  const starSize = size === "sm" ? 12 : size === "md" ? 16 : 20;
  const textClass = size === "sm" ? "text-xs" : size === "md" ? "text-sm" : "text-base";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((starNum) => {
      const i = starNum - 1;
      const filled = i < Math.floor(rating);
      const partial = !filled && i < rating;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative inline-block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Star,
          {
            size: starSize,
            className: "text-muted-foreground/30",
            fill: "currentColor"
          }
        ),
        (filled || partial) && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "absolute inset-0 overflow-hidden",
            style: { width: filled ? "100%" : `${rating % 1 * 100}%` },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                size: starSize,
                className: "text-[oklch(0.70_0.18_80)]",
                fill: "currentColor"
              }
            )
          }
        )
      ] }, starNum);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-mono font-medium text-foreground/80 ${textClass}`, children: rating.toFixed(1) }),
    showCount && count !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `text-muted-foreground ${textClass}`, children: [
      "(",
      count.toLocaleString(),
      ")"
    ] })
  ] });
}
function ProductCard({ product }) {
  const { addItem } = useCart();
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    ue.success(`${product.title} added to cart`, {
      description: "Quantity: 1",
      duration: 3500
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/products/$productId",
      params: { productId: String(product.id) },
      "data-ocid": "product-card",
      className: "group flex flex-col rounded-lg bg-card border border-border overflow-hidden transition-smooth hover:border-primary/30 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-square overflow-hidden bg-muted/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.images[0] ?? "/assets/images/placeholder.svg",
              alt: product.title,
              className: "h-full w-full object-cover transition-smooth group-hover:scale-105",
              onError: (e) => {
                e.currentTarget.src = "/assets/images/placeholder.svg";
              }
            }
          ),
          product.inventoryBadge && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 left-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(InventoryBadge, { type: product.inventoryBadge, size: "sm" }) }),
          !product.inStock && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/60 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display font-semibold text-muted-foreground", children: "Out of Stock" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-1 p-4 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-display uppercase tracking-wider", children: product.category }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-display font-semibold text-foreground leading-tight line-clamp-2 min-w-0", children: product.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StarRating,
            {
              rating: product.rating.average,
              count: product.rating.count,
              size: "sm"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto pt-2 flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-lg font-display font-bold text-foreground", children: [
              "$",
              product.price.toLocaleString("en-US", {
                minimumFractionDigits: 2
              })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "default",
                "data-ocid": "add-to-cart-btn",
                onClick: handleAddToCart,
                disabled: !product.inStock,
                className: "gap-1.5 shrink-0",
                "aria-label": `Add ${product.title} to cart`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 14 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Add" })
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  InventoryBadge as I,
  ProductCard as P,
  Star as S,
  StarRating as a
};
