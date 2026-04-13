import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart } from "@/hooks/useCart";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

export function MiniCart() {
  const {
    items,
    subtotal,
    totalCount,
    isOpen,
    closeCart,
    removeItem,
    updateQty,
  } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent
        side="right"
        data-ocid="mini-cart"
        className="flex flex-col w-full sm:max-w-md bg-card border-l border-border p-0"
      >
        {/* Header */}
        <SheetHeader className="flex flex-row items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} className="text-primary" />
            <SheetTitle className="text-base font-display font-semibold text-foreground">
              Cart
              {totalCount > 0 && (
                <span className="ml-2 text-xs font-mono bg-primary text-primary-foreground rounded-full px-1.5 py-0.5">
                  {totalCount}
                </span>
              )}
            </SheetTitle>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            data-ocid="mini-cart-close"
            className="rounded-md p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X size={16} />
          </button>
        </SheetHeader>

        {/* Items */}
        <div className="flex-1 overflow-y-auto scrollbar-thin py-2">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 py-16 px-5 text-center">
              <ShoppingBag size={40} className="text-muted-foreground/30" />
              <div>
                <p className="font-display font-semibold text-foreground">
                  Your cart is empty
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Add products to get started
                </p>
              </div>
              <Button variant="default" size="sm" onClick={closeCart} asChild>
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
                  Browse Products
                </Link>
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {items.map((item) => (
                <li
                  key={item.productId}
                  data-ocid="cart-item"
                  className="flex gap-3 px-5 py-4"
                >
                  <Link
                    to="/products/$productId"
                    params={{ productId: String(item.productId) }}
                    onClick={closeCart}
                    className="shrink-0 w-16 h-16 rounded-md overflow-hidden bg-muted/40 block"
                  >
                    <img
                      src={
                        item.product.images[0] ??
                        "/assets/images/placeholder.svg"
                      }
                      alt={item.product.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          "/assets/images/placeholder.svg";
                      }}
                    />
                  </Link>
                  <div className="flex flex-col flex-1 min-w-0 gap-1">
                    <Link
                      to="/products/$productId"
                      params={{ productId: String(item.productId) }}
                      onClick={closeCart}
                      className="text-sm font-display font-medium text-foreground line-clamp-2 hover:text-primary transition-colors-fast"
                    >
                      {item.product.title}
                    </Link>
                    <p className="text-sm font-mono font-semibold text-foreground">
                      $
                      {(item.product.price * item.quantity).toLocaleString(
                        "en-US",
                        { minimumFractionDigits: 2 },
                      )}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center border border-border rounded-md overflow-hidden">
                        <button
                          type="button"
                          onClick={() =>
                            updateQty(item.productId, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="px-2 py-1 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors-fast"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-2 py-1 text-xs font-mono font-medium min-w-[2rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQty(item.productId, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="px-2 py-1 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors-fast"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        aria-label="Remove item"
                        data-ocid="remove-cart-item"
                        className="ml-auto p-1 text-muted-foreground hover:text-destructive transition-colors-fast"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border px-5 py-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground font-display">
                Subtotal
              </span>
              <span className="text-base font-display font-bold text-foreground">
                $
                {subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Shipping and taxes calculated at checkout
            </p>
            <Separator className="bg-border" />
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={closeCart}
                asChild
              >
                <Link to="/cart" data-ocid="view-cart-btn">
                  View Cart
                </Link>
              </Button>
              <Button
                variant="default"
                size="sm"
                className="flex-1 gap-1.5"
                onClick={closeCart}
                asChild
              >
                <Link to="/checkout" data-ocid="checkout-btn">
                  Checkout <ArrowRight size={14} />
                </Link>
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
