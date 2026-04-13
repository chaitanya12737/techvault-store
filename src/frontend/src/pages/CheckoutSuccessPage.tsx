import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useSearch } from "@tanstack/react-router";
import { CheckCircle2, ListOrdered, Package, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

function addBusinessDays(days: number): string {
  const date = new Date();
  let added = 0;
  while (added < days) {
    date.setDate(date.getDate() + 1);
    const day = date.getDay();
    if (day !== 0 && day !== 6) added++;
  }
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function Confetti() {
  const [particles] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 1.2,
      color: [
        "bg-primary",
        "bg-blue-400",
        "bg-cyan-400",
        "bg-indigo-400",
        "bg-violet-400",
      ][Math.floor(Math.random() * 5)],
      size: Math.random() > 0.5 ? "w-2 h-2" : "w-1.5 h-3",
    })),
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute top-0 rounded-sm ${p.color} ${p.size} opacity-80`}
          style={{ left: p.left }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{ y: "110vh", opacity: 0, rotate: 720 }}
          transition={{
            duration: 2.5 + Math.random(),
            delay: p.delay,
            ease: "easeIn",
          }}
        />
      ))}
    </div>
  );
}

export default function CheckoutSuccessPage() {
  const search = useSearch({ from: "/checkout/success" });
  const orderNumber = (search as { order?: string }).order ?? "TV-XXXX-XXXXX";
  const estimatedDelivery = addBusinessDays(7);
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShowConfetti(false), 4000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative min-h-[70vh] flex items-center justify-center px-4 py-16 overflow-hidden">
      {showConfetti && <Confetti />}

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-lg w-full"
      >
        {/* Success icon */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            delay: 0.15,
            type: "spring",
            stiffness: 200,
            damping: 18,
          }}
          className="flex justify-center mb-8"
        >
          <div className="relative w-24 h-24">
            <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
            <div className="relative w-24 h-24 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center">
              <CheckCircle2
                className="w-12 h-12 text-primary"
                strokeWidth={1.5}
              />
            </div>
          </div>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="text-center mb-6"
        >
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
            Order Confirmed!
          </h1>
          <p className="text-muted-foreground text-base">
            Thank you for your purchase. Your order has been received and is
            being processed.
          </p>
        </motion.div>

        {/* Order details card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-card border border-border rounded-xl p-6 mb-6 space-y-4"
          data-ocid="checkout-success-card"
        >
          <div className="flex items-center gap-3 pb-4 border-b border-border">
            <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
              <Package className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">
                Order Number
              </p>
              <p
                className="text-lg font-mono font-bold text-foreground"
                data-ocid="success-order-number"
              >
                {orderNumber}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1">
                Status
              </p>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-success" />
                <span className="text-foreground font-medium">Processing</span>
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1">
                Estimated Delivery
              </p>
              <p className="text-foreground font-medium">{estimatedDelivery}</p>
            </div>
          </div>

          <div className="text-sm text-muted-foreground bg-muted/40 rounded-lg px-4 py-3">
            A confirmation email will be sent once your order ships. You can
            track its status in your order history.
          </div>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <Button
            asChild
            size="lg"
            className="flex-1 font-semibold"
            data-ocid="success-view-orders-btn"
          >
            <Link to="/account/orders">
              <ListOrdered className="w-4 h-4 mr-2" />
              View Orders
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="flex-1 font-semibold border-border"
            data-ocid="success-continue-shopping-btn"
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
              <ShoppingBag className="w-4 h-4 mr-2" />
              Continue Shopping
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
