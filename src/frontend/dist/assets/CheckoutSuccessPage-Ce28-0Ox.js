import { c as createLucideIcon, s as useSearch, r as reactExports, j as jsxRuntimeExports, N as Package, B as Button, L as Link, U as ShoppingBag } from "./index-BYyOxG-Z.js";
import { m as motion } from "./proxy-bYNBd8EI.js";
import { C as CircleCheck } from "./circle-check-YXKgwDpn.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M10 12h11", key: "6m4ad9" }],
  ["path", { d: "M10 18h11", key: "11hvi2" }],
  ["path", { d: "M10 6h11", key: "c7qv1k" }],
  ["path", { d: "M4 10h2", key: "16xx2s" }],
  ["path", { d: "M4 6h1v4", key: "cnovpq" }],
  ["path", { d: "M6 18H4c0-1 2-2 2-3s-1-1.5-2-1", key: "m9a95d" }]
];
const ListOrdered = createLucideIcon("list-ordered", __iconNode);
function addBusinessDays(days) {
  const date = /* @__PURE__ */ new Date();
  let added = 0;
  while (added < days) {
    date.setDate(date.getDate() + 1);
    const day = date.getDay();
    if (day !== 0 && day !== 6) added++;
  }
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });
}
function Confetti() {
  const [particles] = reactExports.useState(
    () => Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 1.2,
      color: [
        "bg-primary",
        "bg-blue-400",
        "bg-cyan-400",
        "bg-indigo-400",
        "bg-violet-400"
      ][Math.floor(Math.random() * 5)],
      size: Math.random() > 0.5 ? "w-2 h-2" : "w-1.5 h-3"
    }))
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: particles.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: `absolute top-0 rounded-sm ${p.color} ${p.size} opacity-80`,
      style: { left: p.left },
      initial: { y: -20, opacity: 1, rotate: 0 },
      animate: { y: "110vh", opacity: 0, rotate: 720 },
      transition: {
        duration: 2.5 + Math.random(),
        delay: p.delay,
        ease: "easeIn"
      }
    },
    p.id
  )) });
}
function CheckoutSuccessPage() {
  const search = useSearch({ from: "/checkout/success" });
  const orderNumber = search.order ?? "TV-XXXX-XXXXX";
  const estimatedDelivery = addBusinessDays(7);
  const [showConfetti, setShowConfetti] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setShowConfetti(false), 4e3);
    return () => clearTimeout(t);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-[70vh] flex items-center justify-center px-4 py-16 overflow-hidden", children: [
    showConfetti && /* @__PURE__ */ jsxRuntimeExports.jsx(Confetti, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.92 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        className: "max-w-lg w-full",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { scale: 0.5, opacity: 0 },
              animate: { scale: 1, opacity: 1 },
              transition: {
                delay: 0.15,
                type: "spring",
                stiffness: 200,
                damping: 18
              },
              className: "flex justify-center mb-8",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-24 h-24", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-full bg-primary/20 animate-ping" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative w-24 h-24 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CircleCheck,
                  {
                    className: "w-12 h-12 text-primary",
                    strokeWidth: 1.5
                  }
                ) })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.25 },
              className: "text-center mb-6",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl md:text-4xl font-display font-bold text-foreground mb-3", children: "Order Confirmed!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base", children: "Thank you for your purchase. Your order has been received and is being processed." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.35 },
              className: "bg-card border border-border rounded-xl p-6 mb-6 space-y-4",
              "data-ocid": "checkout-success-card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pb-4 border-b border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-5 h-5 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide font-semibold", children: "Order Number" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-lg font-mono font-bold text-foreground",
                        "data-ocid": "success-order-number",
                        children: orderNumber
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1", children: "Status" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-success" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "Processing" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1", children: "Estimated Delivery" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium", children: estimatedDelivery })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground bg-muted/40 rounded-lg px-4 py-3", children: "A confirmation email will be sent once your order ships. You can track its status in your order history." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.45 },
              className: "flex flex-col sm:flex-row gap-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    asChild: true,
                    size: "lg",
                    className: "flex-1 font-semibold",
                    "data-ocid": "success-view-orders-btn",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/account/orders", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ListOrdered, { className: "w-4 h-4 mr-2" }),
                      "View Orders"
                    ] })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    asChild: true,
                    variant: "outline",
                    size: "lg",
                    className: "flex-1 font-semibold border-border",
                    "data-ocid": "success-continue-shopping-btn",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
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
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4 mr-2" }),
                          "Continue Shopping"
                        ]
                      }
                    )
                  }
                )
              ]
            }
          )
        ]
      }
    )
  ] });
}
export {
  CheckoutSuccessPage as default
};
