import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { MOCK_ORDERS } from "@/hooks/useMockOrders";
import type { Order } from "@/types";
import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronRight, Package, ShoppingBag } from "lucide-react";
import { useEffect } from "react";

function OrderStatusBadge({ status }: { status: Order["orderStatus"] }) {
  const styles: Record<Order["orderStatus"], string> = {
    Processing: "text-primary bg-primary/10 border-primary/20",
    Shipped: "text-chart-1 bg-chart-1/10 border-chart-1/20",
    Delivered: "text-chart-4 bg-chart-4/10 border-chart-4/20",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full border text-xs font-display font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default function OrdersPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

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

  const orders = MOCK_ORDERS;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground font-body mb-3">
            <Link
              to="/account/dashboard"
              className="hover:text-foreground transition-colors-fast"
            >
              Account
            </Link>
            <ChevronRight size={12} />
            <span className="text-foreground">Orders</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Package size={18} className="text-primary" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-display font-bold text-foreground">
                Order History
              </h1>
              <p className="text-sm text-muted-foreground">
                {orders.length} order{orders.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {orders.length === 0 ? (
          <div
            className="bg-card border border-border rounded-2xl p-12 text-center max-w-md mx-auto"
            data-ocid="orders-empty-state"
          >
            <ShoppingBag
              size={48}
              className="text-muted-foreground mx-auto mb-4"
            />
            <h2 className="text-lg font-display font-bold text-foreground mb-2">
              No orders yet
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              When you make a purchase, your orders will appear here.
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
                className="font-display bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Start Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block bg-card border border-border rounded-2xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-5 py-3.5 text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest">
                      Order
                    </th>
                    <th className="text-left px-5 py-3.5 text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest">
                      Date
                    </th>
                    <th className="text-left px-5 py-3.5 text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest">
                      Items
                    </th>
                    <th className="text-right px-5 py-3.5 text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest">
                      Total
                    </th>
                    <th className="text-left px-5 py-3.5 text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest">
                      Status
                    </th>
                    <th className="w-10" />
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, i) => (
                    <tr
                      key={order.id}
                      className={`group hover:bg-muted/30 transition-colors-fast cursor-pointer ${
                        i !== 0 ? "border-t border-border" : ""
                      }`}
                      onClick={() =>
                        navigate({
                          to: "/account/orders/$orderId",
                          params: { orderId: String(order.id) },
                        })
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          navigate({
                            to: "/account/orders/$orderId",
                            params: { orderId: String(order.id) },
                          });
                        }
                      }}
                      tabIndex={0}
                      data-ocid="orders-row"
                    >
                      <td className="px-5 py-4">
                        <p className="text-sm font-display font-semibold text-foreground">
                          #{String(order.id).padStart(5, "0")}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-muted-foreground">
                          {order.items.length} item
                          {order.items.length !== 1 ? "s" : ""}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <p className="text-sm font-mono font-semibold text-foreground">
                          $
                          {order.totalAmount.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                          })}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <OrderStatusBadge status={order.orderStatus} />
                      </td>
                      <td className="px-5 py-4">
                        <ChevronRight
                          size={15}
                          className="text-muted-foreground group-hover:text-foreground transition-colors-fast"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden space-y-3">
              {orders.map((order) => (
                <Link
                  key={order.id}
                  to="/account/orders/$orderId"
                  params={{ orderId: String(order.id) }}
                  data-ocid="orders-card"
                  className="block bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-smooth"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <p className="text-sm font-display font-bold text-foreground">
                        #{String(order.id).padStart(5, "0")}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <OrderStatusBadge status={order.orderStatus} />
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">
                      {order.items.length} item
                      {order.items.length !== 1 ? "s" : ""}
                    </p>
                    <p className="text-sm font-mono font-bold text-foreground">
                      $
                      {order.totalAmount.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                      })}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
