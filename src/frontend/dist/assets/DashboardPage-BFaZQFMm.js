import { c as createLucideIcon, Y as useAuth, q as useNavigate, r as reactExports, j as jsxRuntimeExports, N as Package, U as ShoppingBag, Z as Zap, B as Button, $ as LogOut, L as Link, W as User, a0 as Settings } from "./index-BYyOxG-Z.js";
import { M as MOCK_ORDERS } from "./useMockOrders-D-u-hVs7.js";
import { u as ue } from "./index-BELkWoqz.js";
import { M as MapPin } from "./map-pin-IUR0SSyA.js";
import { C as ChevronRight } from "./chevron-right-DHjtzlJN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode);
const STAT_ICONS = [Package, ShoppingBag, MapPin, Clock];
function DashboardPage() {
  var _a;
  const { isAuthenticated, isLoading, profile, logout } = useAuth();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate({
        to: "/account/login",
        search: { returnUrl: "/account/dashboard" }
      });
    }
  }, [isAuthenticated, isLoading, navigate]);
  if (isLoading || !isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-4rem)] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" }) });
  }
  const orders = MOCK_ORDERS;
  const totalSpent = orders.reduce((s, o) => s + o.totalAmount, 0);
  const memberSince = (profile == null ? void 0 : profile.createdAt) ? new Date(profile.createdAt).getFullYear() : (/* @__PURE__ */ new Date()).getFullYear();
  const stats = [
    {
      label: "Total Orders",
      value: String(orders.length),
      icon: STAT_ICONS[0]
    },
    {
      label: "Total Spent",
      value: `$${totalSpent.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      icon: STAT_ICONS[1]
    },
    {
      label: "Saved Addresses",
      value: String(((_a = profile == null ? void 0 : profile.shippingAddresses) == null ? void 0 : _a.length) ?? 0),
      icon: STAT_ICONS[2]
    },
    { label: "Member Since", value: String(memberSince), icon: STAT_ICONS[3] }
  ];
  const quickLinks = [
    {
      to: "/account/orders",
      label: "View Orders",
      icon: Package,
      desc: "Track and manage your orders",
      comingSoon: false
    },
    {
      to: "/account/dashboard",
      label: "Update Profile",
      icon: User,
      desc: "Edit name, email and preferences",
      comingSoon: false
    },
    {
      to: null,
      label: "Saved Addresses",
      icon: MapPin,
      desc: "Manage delivery addresses",
      comingSoon: true
    },
    {
      to: null,
      label: "Settings",
      icon: Settings,
      desc: "Account settings and security",
      comingSoon: true
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-[calc(100vh-4rem)] bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 24, className: "text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mb-0.5", children: "Welcome back," }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-display font-bold text-foreground", children: (profile == null ? void 0 : profile.displayName) ?? "Valued Member" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mt-0.5", children: profile == null ? void 0 : profile.email })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "outline",
          size: "sm",
          className: "border-border text-muted-foreground hover:text-destructive hover:border-destructive gap-2 font-display",
          onClick: logout,
          "data-ocid": "dashboard-logout-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 14 }),
            "Sign Out"
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-display font-semibold text-muted-foreground uppercase tracking-widest mb-4", children: "Account Overview" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-2 md:grid-cols-4 gap-4",
            "data-ocid": "dashboard-stats",
            children: stats.map((stat) => {
              const Icon = stat.icon;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-card border border-border rounded-xl p-4 flex flex-col gap-3 hover:border-primary/30 transition-smooth",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 15, className: "text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl md:text-2xl font-display font-bold text-foreground", children: stat.value }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-0.5", children: stat.label })
                    ] })
                  ]
                },
                stat.label
              );
            })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-display font-semibold text-muted-foreground uppercase tracking-widest", children: "Recent Orders" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/account/orders",
              className: "text-xs text-primary hover:underline font-display flex items-center gap-1",
              "data-ocid": "dashboard-view-orders",
              children: [
                "View all ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 })
              ]
            }
          )
        ] }),
        orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-xl p-8 text-center",
            "data-ocid": "dashboard-empty-orders",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Package,
                {
                  size: 32,
                  className: "text-muted-foreground mx-auto mb-3"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No orders yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Start shopping to see your orders here" }),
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
                      className: "mt-4 font-display bg-primary text-primary-foreground hover:bg-primary/90",
                      size: "sm",
                      children: "Browse Products"
                    }
                  )
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl overflow-hidden", children: orders.slice(0, 3).map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/account/orders/$orderId",
            params: { orderId: String(order.id) },
            "data-ocid": "dashboard-order-row",
            className: `flex items-center gap-4 px-4 py-3.5 hover:bg-muted/50 transition-colors-fast ${i !== 0 ? "border-t border-border" : ""}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 15, className: "text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-display font-semibold text-foreground", children: [
                  "Order #",
                  String(order.id).padStart(5, "0")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  order.items.length,
                  " item",
                  order.items.length !== 1 ? "s" : "",
                  " ·",
                  " ",
                  new Date(order.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                  })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-mono font-semibold text-foreground", children: [
                  "$",
                  order.totalAmount.toLocaleString("en-US", {
                    minimumFractionDigits: 2
                  })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: order.orderStatus })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ChevronRight,
                {
                  size: 14,
                  className: "text-muted-foreground shrink-0"
                }
              )
            ]
          },
          order.id
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-display font-semibold text-muted-foreground uppercase tracking-widest mb-4", children: "Quick Actions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
            "data-ocid": "dashboard-quick-links",
            children: quickLinks.map((link) => {
              const Icon = link.icon;
              const sharedClass = "flex items-center gap-3 bg-card border border-border rounded-xl p-4 hover:border-primary/30 hover:bg-muted/30 transition-smooth group w-full text-left";
              const inner = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-secondary flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Icon,
                  {
                    size: 15,
                    className: "text-muted-foreground group-hover:text-primary transition-colors-fast"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground", children: link.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: link.desc })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ChevronRight,
                  {
                    size: 14,
                    className: "text-muted-foreground shrink-0 group-hover:text-foreground transition-colors-fast"
                  }
                )
              ] });
              if (link.comingSoon) {
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `dashboard-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`,
                    className: sharedClass,
                    onClick: () => ue.info(`${link.label} — Coming soon!`, {
                      description: "This feature is under development.",
                      duration: 3e3
                    }),
                    children: inner
                  },
                  link.label
                );
              }
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: link.to,
                  "data-ocid": `dashboard-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`,
                  className: sharedClass,
                  children: inner
                },
                link.label
              );
            })
          }
        )
      ] })
    ] })
  ] });
}
function StatusBadge({ status }) {
  const map = {
    Processing: "text-primary bg-primary/10 border-primary/20",
    Shipped: "text-chart-1 bg-chart-1/10 border-chart-1/20",
    Delivered: "text-chart-4 bg-chart-4/10 border-chart-4/20"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-display font-semibold ${map[status] ?? "text-muted-foreground bg-muted border-border"}`,
      children: status
    }
  );
}
export {
  DashboardPage as default
};
