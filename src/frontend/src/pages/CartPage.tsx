import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/useCart";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

function formatPrice(n: number) {
  return `$${n.toFixed(2)}`;
}

const SHIPPING_THRESHOLD = 50;
const SHIPPING_COST = 9.99;
const TAX_RATE = 0.08;

export default function CartPage() {
  const { items, subtotal, updateQty, removeItem } = useCart();

  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center gap-6 text-center"
          data-ocid="cart-empty-state"
        >
          <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
            <ShoppingBag className="w-12 h-12 text-muted-foreground" />
          </div>
          <div>
            <h2 className="text-2xl font-display font-bold text-foreground mb-2">
              Your cart is empty
            </h2>
            <p className="text-muted-foreground max-w-xs">
              Looks like you haven't added anything yet. Explore our latest tech
              drops.
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="font-semibold px-8"
            data-ocid="cart-empty-shop-btn"
          >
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
              Start Shopping
            </Link>
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl">
      <motion.h1
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="text-3xl font-display font-bold text-foreground mb-8"
      >
        Shopping Cart
        <span className="ml-3 text-lg font-body font-normal text-muted-foreground">
          ({items.length} {items.length === 1 ? "item" : "items"})
        </span>
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <AnimatePresence initial={false}>
            {items.map((item, index) => (
              <motion.div
                key={item.productId}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -40, transition: { duration: 0.2 } }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-card rounded-xl border border-border p-4 flex gap-4 items-start"
                data-ocid={`cart-item-${item.productId}`}
              >
                {/* Image */}
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "/assets/images/placeholder.svg";
                    }}
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <Link
                    to="/products/$productId"
                    params={{ productId: String(item.productId) }}
                    className="text-sm md:text-base font-semibold text-foreground hover:text-primary transition-colors line-clamp-2"
                  >
                    {item.product.title}
                  </Link>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {item.product.category}
                  </p>
                  <p className="text-sm font-semibold text-primary mt-1">
                    {formatPrice(item.product.price)}
                  </p>

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity Controls */}
                    <div
                      className="flex items-center gap-1 bg-secondary rounded-lg p-1"
                      data-ocid={`cart-qty-${item.productId}`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          updateQty(item.productId, item.quantity - 1)
                        }
                        className="w-7 h-7 rounded flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-smooth"
                        aria-label="Decrease quantity"
                        data-ocid={`cart-qty-dec-${item.productId}`}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-foreground">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQty(item.productId, item.quantity + 1)
                        }
                        className="w-7 h-7 rounded flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-smooth"
                        aria-label="Increase quantity"
                        data-ocid={`cart-qty-inc-${item.productId}`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-foreground">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        className="text-muted-foreground hover:text-destructive transition-colors-fast p-1"
                        aria-label="Remove item"
                        data-ocid={`cart-remove-${item.productId}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="mt-2">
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
              className="text-sm text-primary hover:underline inline-flex items-center gap-1.5 transition-colors"
              data-ocid="cart-continue-shopping"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="lg:col-span-1"
        >
          <div
            className="bg-card border border-border rounded-xl p-6 sticky top-24"
            data-ocid="cart-summary"
          >
            <h2 className="text-lg font-display font-bold text-foreground mb-5">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-foreground/80">
                <span>Subtotal</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-foreground/80">
                <span>Estimated Shipping</span>
                <span className="font-medium">
                  {shipping === 0 ? (
                    <span className="text-success">Free</span>
                  ) : (
                    formatPrice(shipping)
                  )}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-muted-foreground">
                  Add {formatPrice(SHIPPING_THRESHOLD - subtotal)} more for free
                  shipping
                </p>
              )}
              <div className="flex justify-between text-foreground/80">
                <span>Estimated Tax (8%)</span>
                <span className="font-medium">{formatPrice(tax)}</span>
              </div>

              <Separator className="my-1" />

              <div className="flex justify-between font-bold text-base text-foreground pt-1">
                <span>Grand Total</span>
                <span className="text-gradient-blue">{formatPrice(total)}</span>
              </div>
            </div>

            <Button
              asChild
              size="lg"
              className="w-full mt-6 font-semibold"
              data-ocid="cart-checkout-btn"
            >
              <Link to="/checkout">
                Proceed to Checkout
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
