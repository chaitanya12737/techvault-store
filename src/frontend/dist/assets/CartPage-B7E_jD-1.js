import { M as useCart, j as jsxRuntimeExports, U as ShoppingBag, B as Button, L as Link, Q as Minus, T as Plus, V as Trash2, E as Separator, A as ArrowRight } from "./index-BYyOxG-Z.js";
import { m as motion } from "./proxy-bYNBd8EI.js";
import { A as AnimatePresence } from "./index-B9mSTd7q.js";
function formatPrice(n) {
  return `$${n.toFixed(2)}`;
}
const SHIPPING_THRESHOLD = 50;
const SHIPPING_COST = 9.99;
const TAX_RATE = 0.08;
function CartPage() {
  const { items, subtotal, updateQty, removeItem } = useCart();
  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[60vh] flex flex-col items-center justify-center px-4 py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.4 },
        className: "flex flex-col items-center gap-6 text-center",
        "data-ocid": "cart-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-12 h-12 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold text-foreground mb-2", children: "Your cart is empty" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xs", children: "Looks like you haven't added anything yet. Explore our latest tech drops." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              size: "lg",
              className: "font-semibold px-8",
              "data-ocid": "cart-empty-shop-btn",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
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
                  children: "Start Shopping"
                }
              )
            }
          )
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10 max-w-6xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.h1,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35 },
        className: "text-3xl font-display font-bold text-foreground mb-8",
        children: [
          "Shopping Cart",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-3 text-lg font-body font-normal text-muted-foreground", children: [
            "(",
            items.length,
            " ",
            items.length === 1 ? "item" : "items",
            ")"
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 flex flex-col gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: items.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, x: -40, transition: { duration: 0.2 } },
            transition: { duration: 0.3, delay: index * 0.05 },
            className: "bg-card rounded-xl border border-border p-4 flex gap-4 items-start",
            "data-ocid": `cart-item-${item.productId}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 md:w-24 md:h-24 rounded-lg bg-muted overflow-hidden flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: item.product.images[0],
                  alt: item.product.title,
                  className: "w-full h-full object-cover",
                  onError: (e) => {
                    e.target.src = "/assets/images/placeholder.svg";
                  }
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/products/$productId",
                    params: { productId: String(item.productId) },
                    className: "text-sm md:text-base font-semibold text-foreground hover:text-primary transition-colors line-clamp-2",
                    children: item.product.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: item.product.category }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary mt-1", children: formatPrice(item.product.price) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-1 bg-secondary rounded-lg p-1",
                      "data-ocid": `cart-qty-${item.productId}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => updateQty(item.productId, item.quantity - 1),
                            className: "w-7 h-7 rounded flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-smooth",
                            "aria-label": "Decrease quantity",
                            "data-ocid": `cart-qty-dec-${item.productId}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3.5 h-3.5" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 text-center text-sm font-semibold text-foreground", children: item.quantity }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => updateQty(item.productId, item.quantity + 1),
                            className: "w-7 h-7 rounded flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-smooth",
                            "aria-label": "Increase quantity",
                            "data-ocid": `cart-qty-inc-${item.productId}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-foreground", children: formatPrice(item.product.price * item.quantity) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => removeItem(item.productId),
                        className: "text-muted-foreground hover:text-destructive transition-colors-fast p-1",
                        "aria-label": "Remove item",
                        "data-ocid": `cart-remove-${item.productId}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                      }
                    )
                  ] })
                ] })
              ] })
            ]
          },
          item.productId
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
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
            className: "text-sm text-primary hover:underline inline-flex items-center gap-1.5 transition-colors",
            "data-ocid": "cart-continue-shopping",
            children: "← Continue Shopping"
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.15 },
          className: "lg:col-span-1",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border rounded-xl p-6 sticky top-24",
              "data-ocid": "cart-summary",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-bold text-foreground mb-5", children: "Order Summary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground/80", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: formatPrice(subtotal) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground/80", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Estimated Shipping" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: shipping === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-success", children: "Free" }) : formatPrice(shipping) })
                  ] }),
                  shipping > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    "Add ",
                    formatPrice(SHIPPING_THRESHOLD - subtotal),
                    " more for free shipping"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground/80", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Estimated Tax (8%)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: formatPrice(tax) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-1" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold text-base text-foreground pt-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Grand Total" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-blue", children: formatPrice(total) })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    asChild: true,
                    size: "lg",
                    className: "w-full mt-6 font-semibold",
                    "data-ocid": "cart-checkout-btn",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/checkout", children: [
                      "Proceed to Checkout",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 w-4 h-4" })
                    ] })
                  }
                )
              ]
            }
          )
        }
      )
    ] })
  ] });
}
export {
  CartPage as default
};
