import { useAuth } from "@/hooks/useAuth";
import { MOCK_ORDERS } from "@/hooks/useMockOrders";
import type { Order } from "@/types";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  Calendar,
  ChevronRight,
  CreditCard,
  MapPin,
  Package,
  Truck,
} from "lucide-react";
import { useEffect } from "react";

function OrderStatusBadge({ status }: { status: Order["orderStatus"] }) {
  const styles: Record<Order["orderStatus"], string> = {
    Processing: "text-primary bg-primary/10 border-primary/20",
    Shipped: "text-chart-1 bg-chart-1/10 border-chart-1/20",
    Delivered: "text-chart-4 bg-chart-4/10 border-chart-4/20",
  };
  const icons: Record<Order["orderStatus"], typeof Package> = {
    Processing: Package,
    Shipped: Truck,
    Delivered: Calendar,
  };
  const Icon = icons[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-sm font-display font-semibold ${styles[status]}`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}

function InfoCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
          {icon}
        </div>
        <h3 className="text-sm font-display font-semibold text-foreground">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

export default function OrderDetailPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const { orderId } = useParams({ strict: false }) as { orderId: string };

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate({
        to: "/account/login",
        search: { returnUrl: "/account/orders" },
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

  const order = MOCK_ORDERS.find((o) => String(o.id) === orderId);

  if (!order) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-background">
        <div className="text-center" data-ocid="order-not-found">
          <Package size={48} className="text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-display font-bold text-foreground mb-2">
            Order not found
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            This order doesn&apos;t exist or has been removed.
          </p>
          <Link
            to="/account/orders"
            className="text-primary hover:underline font-display text-sm"
          >
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = order.items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping =
    order.totalAmount - subtotal > 0 ? order.totalAmount - subtotal : 0;
  const { shippingAddress } = order;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground font-body mb-3 flex-wrap">
            <Link
              to="/account/dashboard"
              className="hover:text-foreground transition-colors-fast"
            >
              Account
            </Link>
            <ChevronRight size={12} />
            <Link
              to="/account/orders"
              className="hover:text-foreground transition-colors-fast"
            >
              Orders
            </Link>
            <ChevronRight size={12} />
            <span className="text-foreground">
              #{String(order.id).padStart(5, "0")}
            </span>
          </nav>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-xl md:text-2xl font-display font-bold text-foreground">
                Order #{String(order.id).padStart(5, "0")}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Placed on{" "}
                {new Date(order.createdAt).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <OrderStatusBadge status={order.orderStatus} />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Items + Delivery */}
          <div className="lg:col-span-2 space-y-6">
            {/* Items list */}
            <div
              className="bg-card border border-border rounded-xl overflow-hidden"
              data-ocid="order-items"
            >
              <div className="px-5 py-4 border-b border-border flex items-center gap-2">
                <Package size={15} className="text-primary" />
                <h2 className="text-sm font-display font-semibold text-foreground">
                  Items ({order.items.length})
                </h2>
              </div>
              {order.items.map((item, i) => (
                <div
                  key={`${item.productId}-${i}`}
                  className={`flex items-center gap-4 px-5 py-4 ${
                    i !== 0 ? "border-t border-border" : ""
                  }`}
                >
                  <div className="w-16 h-16 rounded-lg bg-muted/40 overflow-hidden shrink-0 border border-border">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          "/assets/images/placeholder.svg";
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-display font-semibold text-foreground truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-mono font-bold text-foreground">
                      $
                      {(item.price * item.quantity).toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                      })}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      $
                      {item.price.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                      })}{" "}
                      each
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Estimated Delivery */}
            <InfoCard
              title="Estimated Delivery"
              icon={<Calendar size={13} className="text-primary" />}
            >
              <div className="flex items-center gap-3">
                <Truck size={18} className="text-chart-1 shrink-0" />
                <div>
                  <p className="text-sm font-display font-semibold text-foreground">
                    {new Date(order.estimatedDelivery).toLocaleDateString(
                      "en-US",
                      {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      },
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Standard shipping · 5–7 business days
                  </p>
                </div>
              </div>
            </InfoCard>
          </div>

          {/* Right: Summary cards */}
          <div className="space-y-4">
            {/* Order Total */}
            <div
              className="bg-card border border-border rounded-xl p-5"
              data-ocid="order-summary"
            >
              <h2 className="text-sm font-display font-semibold text-foreground mb-4">
                Order Summary
              </h2>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-mono font-medium text-foreground">
                    $
                    {subtotal.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-mono font-medium text-foreground">
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-mono font-medium text-foreground">
                    Included
                  </span>
                </div>
                <div className="border-t border-border pt-2.5 flex justify-between">
                  <span className="font-display font-bold text-foreground">
                    Total
                  </span>
                  <span className="font-mono font-bold text-foreground text-base">
                    $
                    {order.totalAmount.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <InfoCard
              title="Shipping Address"
              icon={<MapPin size={13} className="text-primary" />}
            >
              <address className="not-italic text-sm text-muted-foreground leading-relaxed">
                <p className="font-display font-semibold text-foreground mb-0.5">
                  {shippingAddress.fullName}
                </p>
                <p>{shippingAddress.line1}</p>
                {shippingAddress.line2 && <p>{shippingAddress.line2}</p>}
                <p>
                  {shippingAddress.city}, {shippingAddress.state}{" "}
                  {shippingAddress.postalCode}
                </p>
                <p>{shippingAddress.country}</p>
              </address>
            </InfoCard>

            {/* Payment Method */}
            <InfoCard
              title="Payment Method"
              icon={<CreditCard size={13} className="text-primary" />}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-7 rounded bg-secondary border border-border flex items-center justify-center shrink-0">
                  <CreditCard size={14} className="text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-display font-semibold text-foreground">
                    Mock Credit Card
                  </p>
                  <p className="text-xs text-muted-foreground">
                    ending in 4242
                  </p>
                </div>
              </div>
            </InfoCard>
          </div>
        </div>
      </div>
    </div>
  );
}
