import { Y as useAuth, q as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link, N as Package, U as ShoppingBag, B as Button } from "./index-BYyOxG-Z.js";
import { M as MOCK_ORDERS } from "./useMockOrders-D-u-hVs7.js";
import { C as ChevronRight } from "./chevron-right-DHjtzlJN.js";
function OrderStatusBadge({ status }) {
  const styles = {
    Processing: "text-primary bg-primary/10 border-primary/20",
    Shipped: "text-chart-1 bg-chart-1/10 border-chart-1/20",
    Delivered: "text-chart-4 bg-chart-4/10 border-chart-4/20"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2.5 py-1 rounded-full border text-xs font-display font-semibold ${styles[status]}`,
      children: status
    }
  );
}
function OrdersPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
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
  const orders = MOCK_ORDERS;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-[calc(100vh-4rem)] bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-2 text-xs text-muted-foreground font-body mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/account/dashboard",
            className: "hover:text-foreground transition-colors-fast",
            children: "Account"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Orders" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 18, className: "text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl md:text-2xl font-display font-bold text-foreground", children: "Order History" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            orders.length,
            " order",
            orders.length !== 1 ? "s" : ""
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-8", children: orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-2xl p-12 text-center max-w-md mx-auto",
        "data-ocid": "orders-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ShoppingBag,
            {
              size: 48,
              className: "text-muted-foreground mx-auto mb-4"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-bold text-foreground mb-2", children: "No orders yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "When you make a purchase, your orders will appear here." }),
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
                  type: "button",
                  className: "font-display bg-primary text-primary-foreground hover:bg-primary/90",
                  children: "Start Shopping"
                }
              )
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block bg-card border border-border rounded-2xl overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3.5 text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest", children: "Order" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3.5 text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest", children: "Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3.5 text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest", children: "Items" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-5 py-3.5 text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3.5 text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-10" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: orders.map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: `group hover:bg-muted/30 transition-colors-fast cursor-pointer ${i !== 0 ? "border-t border-border" : ""}`,
            onClick: () => navigate({
              to: "/account/orders/$orderId",
              params: { orderId: String(order.id) }
            }),
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                navigate({
                  to: "/account/orders/$orderId",
                  params: { orderId: String(order.id) }
                });
              }
            },
            tabIndex: 0,
            "data-ocid": "orders-row",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-display font-semibold text-foreground", children: [
                "#",
                String(order.id).padStart(5, "0")
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: new Date(order.createdAt).toLocaleDateString(
                "en-US",
                {
                  month: "short",
                  day: "numeric",
                  year: "numeric"
                }
              ) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                order.items.length,
                " item",
                order.items.length !== 1 ? "s" : ""
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-mono font-semibold text-foreground", children: [
                "$",
                order.totalAmount.toLocaleString("en-US", {
                  minimumFractionDigits: 2
                })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(OrderStatusBadge, { status: order.orderStatus }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                ChevronRight,
                {
                  size: 15,
                  className: "text-muted-foreground group-hover:text-foreground transition-colors-fast"
                }
              ) })
            ]
          },
          order.id
        )) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden space-y-3", children: orders.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/account/orders/$orderId",
          params: { orderId: String(order.id) },
          "data-ocid": "orders-card",
          className: "block bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-display font-bold text-foreground", children: [
                  "#",
                  String(order.id).padStart(5, "0")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: new Date(order.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric"
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(OrderStatusBadge, { status: order.orderStatus })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                order.items.length,
                " item",
                order.items.length !== 1 ? "s" : ""
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-mono font-bold text-foreground", children: [
                "$",
                order.totalAmount.toLocaleString("en-US", {
                  minimumFractionDigits: 2
                })
              ] })
            ] })
          ]
        },
        order.id
      )) })
    ] }) })
  ] });
}
export {
  OrdersPage as default
};
