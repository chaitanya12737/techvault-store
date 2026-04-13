import { c as createLucideIcon, Y as useAuth, q as useNavigate, H as useParams, r as reactExports, j as jsxRuntimeExports, N as Package, L as Link } from "./index-BYyOxG-Z.js";
import { M as MOCK_ORDERS } from "./useMockOrders-D-u-hVs7.js";
import { C as ChevronRight } from "./chevron-right-DHjtzlJN.js";
import { T as Truck } from "./truck-BXrBWXlT.js";
import { M as MapPin } from "./map-pin-IUR0SSyA.js";
import { C as CreditCard } from "./credit-card-CmSrFTAI.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode);
function OrderStatusBadge({ status }) {
  const styles = {
    Processing: "text-primary bg-primary/10 border-primary/20",
    Shipped: "text-chart-1 bg-chart-1/10 border-chart-1/20",
    Delivered: "text-chart-4 bg-chart-4/10 border-chart-4/20"
  };
  const icons = {
    Processing: Package,
    Shipped: Truck,
    Delivered: Calendar
  };
  const Icon = icons[status];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: `inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-sm font-display font-semibold ${styles[status]}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 13 }),
        status
      ]
    }
  );
}
function InfoCard({
  title,
  icon,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center", children: icon }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-display font-semibold text-foreground", children: title })
    ] }),
    children
  ] });
}
function OrderDetailPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const { orderId } = useParams({ strict: false });
  reactExports.useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate({
        to: "/account/login",
        search: { returnUrl: "/account/orders" }
      });
    }
  }, [isAuthenticated, isLoading, navigate]);
  if (isLoading || !isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-4rem)] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" }) });
  }
  const order = MOCK_ORDERS.find((o) => String(o.id) === orderId);
  if (!order) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-4rem)] flex items-center justify-center bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-ocid": "order-not-found", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 48, className: "text-muted-foreground mx-auto mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-bold text-foreground mb-2", children: "Order not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "This order doesn't exist or has been removed." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/account/orders",
          className: "text-primary hover:underline font-display text-sm",
          children: "Back to Orders"
        }
      )
    ] }) });
  }
  const subtotal = order.items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = order.totalAmount - subtotal > 0 ? order.totalAmount - subtotal : 0;
  const { shippingAddress } = order;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-[calc(100vh-4rem)] bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-2 text-xs text-muted-foreground font-body mb-3 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/account/dashboard",
            className: "hover:text-foreground transition-colors-fast",
            children: "Account"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/account/orders",
            className: "hover:text-foreground transition-colors-fast",
            children: "Orders"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
          "#",
          String(order.id).padStart(5, "0")
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl md:text-2xl font-display font-bold text-foreground", children: [
            "Order #",
            String(order.id).padStart(5, "0")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
            "Placed on",
            " ",
            new Date(order.createdAt).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric"
            })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(OrderStatusBadge, { status: order.orderStatus })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-xl overflow-hidden",
            "data-ocid": "order-items",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-border flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 15, className: "text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-display font-semibold text-foreground", children: [
                  "Items (",
                  order.items.length,
                  ")"
                ] })
              ] }),
              order.items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `flex items-center gap-4 px-5 py-4 ${i !== 0 ? "border-t border-border" : ""}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-lg bg-muted/40 overflow-hidden shrink-0 border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: item.image,
                        alt: item.title,
                        className: "w-full h-full object-cover",
                        onError: (e) => {
                          e.currentTarget.src = "/assets/images/placeholder.svg";
                        }
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground truncate", children: item.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                        "Qty: ",
                        item.quantity
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-mono font-bold text-foreground", children: [
                        "$",
                        (item.price * item.quantity).toLocaleString("en-US", {
                          minimumFractionDigits: 2
                        })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                        "$",
                        item.price.toLocaleString("en-US", {
                          minimumFractionDigits: 2
                        }),
                        " ",
                        "each"
                      ] })
                    ] })
                  ]
                },
                `${item.productId}-${i}`
              ))
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InfoCard,
          {
            title: "Estimated Delivery",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 13, className: "text-primary" }),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { size: 18, className: "text-chart-1 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground", children: new Date(order.estimatedDelivery).toLocaleDateString(
                  "en-US",
                  {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Standard shipping · 5–7 business days" })
              ] })
            ] })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-xl p-5",
            "data-ocid": "order-summary",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-display font-semibold text-foreground mb-4", children: "Order Summary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-medium text-foreground", children: [
                    "$",
                    subtotal.toLocaleString("en-US", {
                      minimumFractionDigits: 2
                    })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Shipping" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-medium text-foreground", children: shipping === 0 ? "Free" : `$${shipping.toFixed(2)}` })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Tax" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-medium text-foreground", children: "Included" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-2.5 flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground", children: "Total" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-foreground text-base", children: [
                    "$",
                    order.totalAmount.toLocaleString("en-US", {
                      minimumFractionDigits: 2
                    })
                  ] })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InfoCard,
          {
            title: "Shipping Address",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 13, className: "text-primary" }),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("address", { className: "not-italic text-sm text-muted-foreground leading-relaxed", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground mb-0.5", children: shippingAddress.fullName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: shippingAddress.line1 }),
              shippingAddress.line2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: shippingAddress.line2 }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                shippingAddress.city,
                ", ",
                shippingAddress.state,
                " ",
                shippingAddress.postalCode
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: shippingAddress.country })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InfoCard,
          {
            title: "Payment Method",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 13, className: "text-primary" }),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-7 rounded bg-secondary border border-border flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 14, className: "text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground", children: "Mock Credit Card" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "ending in 4242" })
              ] })
            ] })
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  OrderDetailPage as default
};
