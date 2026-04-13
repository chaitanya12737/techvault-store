import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { MOCK_ORDERS } from "@/hooks/useMockOrders";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ChevronRight,
  Clock,
  LogOut,
  MapPin,
  Package,
  Settings,
  ShoppingBag,
  User,
  Zap,
} from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";

const STAT_ICONS = [Package, ShoppingBag, MapPin, Clock];

export default function DashboardPage() {
  const { isAuthenticated, isLoading, profile, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate({
        to: "/account/login",
        search: { returnUrl: "/account/dashboard" },
      });
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const orders = MOCK_ORDERS;
  const totalSpent = orders.reduce((s, o) => s + o.totalAmount, 0);
  const memberSince = profile?.createdAt
    ? new Date(profile.createdAt).getFullYear()
    : new Date().getFullYear();

  const stats = [
    {
      label: "Total Orders",
      value: String(orders.length),
      icon: STAT_ICONS[0],
    },
    {
      label: "Total Spent",
      value: `$${totalSpent.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      icon: STAT_ICONS[1],
    },
    {
      label: "Saved Addresses",
      value: String(profile?.shippingAddresses?.length ?? 0),
      icon: STAT_ICONS[2],
    },
    { label: "Member Since", value: String(memberSince), icon: STAT_ICONS[3] },
  ];

  const quickLinks = [
    {
      to: "/account/orders" as const,
      label: "View Orders",
      icon: Package,
      desc: "Track and manage your orders",
      comingSoon: false,
    },
    {
      to: "/account/dashboard" as const,
      label: "Update Profile",
      icon: User,
      desc: "Edit name, email and preferences",
      comingSoon: false,
    },
    {
      to: null,
      label: "Saved Addresses",
      icon: MapPin,
      desc: "Manage delivery addresses",
      comingSoon: true,
    },
    {
      to: null,
      label: "Settings",
      icon: Settings,
      desc: "Account settings and security",
      comingSoon: true,
    },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background">
      {/* Hero banner */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <Zap size={24} className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-body mb-0.5">
                  Welcome back,
                </p>
                <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                  {profile?.displayName ?? "Valued Member"}
                </h1>
                <p className="text-sm text-muted-foreground font-body mt-0.5">
                  {profile?.email}
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="border-border text-muted-foreground hover:text-destructive hover:border-destructive gap-2 font-display"
              onClick={logout}
              data-ocid="dashboard-logout-btn"
            >
              <LogOut size={14} />
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Stats */}
        <section>
          <h2 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-widest mb-4">
            Account Overview
          </h2>
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            data-ocid="dashboard-stats"
          >
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-card border border-border rounded-xl p-4 flex flex-col gap-3 hover:border-primary/30 transition-smooth"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon size={15} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xl md:text-2xl font-display font-bold text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground font-body mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Recent Orders */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-widest">
              Recent Orders
            </h2>
            <Link
              to="/account/orders"
              className="text-xs text-primary hover:underline font-display flex items-center gap-1"
              data-ocid="dashboard-view-orders"
            >
              View all <ChevronRight size={12} />
            </Link>
          </div>
          {orders.length === 0 ? (
            <div
              className="bg-card border border-border rounded-xl p-8 text-center"
              data-ocid="dashboard-empty-orders"
            >
              <Package
                size={32}
                className="text-muted-foreground mx-auto mb-3"
              />
              <p className="font-display font-semibold text-foreground">
                No orders yet
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Start shopping to see your orders here
              </p>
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
                  type="button"
                  className="mt-4 font-display bg-primary text-primary-foreground hover:bg-primary/90"
                  size="sm"
                >
                  Browse Products
                </Button>
              </Link>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              {orders.slice(0, 3).map((order, i) => (
                <Link
                  key={order.id}
                  to="/account/orders/$orderId"
                  params={{ orderId: String(order.id) }}
                  data-ocid="dashboard-order-row"
                  className={`flex items-center gap-4 px-4 py-3.5 hover:bg-muted/50 transition-colors-fast ${
                    i !== 0 ? "border-t border-border" : ""
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Package size={15} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-display font-semibold text-foreground">
                      Order #{String(order.id).padStart(5, "0")}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {order.items.length} item
                      {order.items.length !== 1 ? "s" : ""} ·{" "}
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-mono font-semibold text-foreground">
                      $
                      {order.totalAmount.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                      })}
                    </p>
                    <StatusBadge status={order.orderStatus} />
                  </div>
                  <ChevronRight
                    size={14}
                    className="text-muted-foreground shrink-0"
                  />
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Quick Links */}
        <section>
          <h2 className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-widest mb-4">
            Quick Actions
          </h2>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            data-ocid="dashboard-quick-links"
          >
            {quickLinks.map((link) => {
              const Icon = link.icon;
              const sharedClass =
                "flex items-center gap-3 bg-card border border-border rounded-xl p-4 hover:border-primary/30 hover:bg-muted/30 transition-smooth group w-full text-left";
              const inner = (
                <>
                  <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-smooth">
                    <Icon
                      size={15}
                      className="text-muted-foreground group-hover:text-primary transition-colors-fast"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-display font-semibold text-foreground">
                      {link.label}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {link.desc}
                    </p>
                  </div>
                  <ChevronRight
                    size={14}
                    className="text-muted-foreground shrink-0 group-hover:text-foreground transition-colors-fast"
                  />
                </>
              );
              if (link.comingSoon) {
                return (
                  <button
                    key={link.label}
                    type="button"
                    data-ocid={`dashboard-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className={sharedClass}
                    onClick={() =>
                      toast.info(`${link.label} — Coming soon!`, {
                        description: "This feature is under development.",
                        duration: 3000,
                      })
                    }
                  >
                    {inner}
                  </button>
                );
              }
              return (
                <Link
                  key={link.label}
                  to={link.to!}
                  data-ocid={`dashboard-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={sharedClass}
                >
                  {inner}
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Processing: "text-primary bg-primary/10 border-primary/20",
    Shipped: "text-chart-1 bg-chart-1/10 border-chart-1/20",
    Delivered: "text-chart-4 bg-chart-4/10 border-chart-4/20",
  };
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-display font-semibold ${map[status] ?? "text-muted-foreground bg-muted border-border"}`}
    >
      {status}
    </span>
  );
}
