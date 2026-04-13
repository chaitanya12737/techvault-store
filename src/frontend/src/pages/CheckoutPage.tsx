import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/useCart";
import { useNavigate } from "@tanstack/react-router";
import { CreditCard, Lock, MapPin, User } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

function formatPrice(n: number) {
  return `$${n.toFixed(2)}`;
}

const SHIPPING_COST = 9.99;
const TAX_RATE = 0.08;

interface FormErrors {
  email?: string;
  fullName?: string;
  street?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  cardNumber?: string;
  expiry?: string;
  cvv?: string;
}

interface FormValues {
  email: string;
  fullName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.email) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter a valid email address";
  if (!values.fullName) errors.fullName = "Full name is required";
  if (!values.street) errors.street = "Street address is required";
  if (!values.city) errors.city = "City is required";
  if (!values.state) errors.state = "State is required";
  if (!values.postalCode) errors.postalCode = "Postal code is required";
  if (!values.cardNumber) errors.cardNumber = "Card number is required";
  else if (values.cardNumber.replace(/\s/g, "").length !== 16)
    errors.cardNumber = "Enter a valid 16-digit card number";
  if (!values.expiry) errors.expiry = "Expiry date is required";
  else if (!/^\d{2}\/\d{2}$/.test(values.expiry))
    errors.expiry = "Format: MM/YY";
  if (!values.cvv) errors.cvv = "CVV is required";
  else if (!/^\d{3,4}$/.test(values.cvv)) errors.cvv = "Enter a valid CVV";
  return errors;
}

function formatCardNumber(v: string) {
  return v
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function formatExpiry(v: string) {
  const digits = v.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p className="text-destructive text-xs mt-1" role="alert">
      {msg}
    </p>
  );
}

function SectionHeading({
  icon: Icon,
  title,
}: {
  icon: React.ElementType;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2 mb-5">
      <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
        <Icon className="w-4 h-4 text-primary" />
      </div>
      <h2 className="text-base font-display font-bold text-foreground">
        {title}
      </h2>
    </div>
  );
}

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const shipping = subtotal >= 50 ? 0 : SHIPPING_COST;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;

  const [values, setValues] = useState<FormValues>({
    email: "",
    fullName: "",
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "United States",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(field: keyof FormValues, raw: string) {
    let value = raw;
    if (field === "cardNumber") value = formatCardNumber(raw);
    if (field === "expiry") value = formatExpiry(raw);
    if (field === "cvv") value = raw.replace(/\D/g, "").slice(0, 4);
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(values);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    const orderNum = `TV-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    clearCart();
    navigate({ to: "/checkout/success", search: { order: orderNum } });
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl">
      <motion.h1
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-display font-bold text-foreground mb-8"
      >
        Checkout
      </motion.h1>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form Sections */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="bg-card border border-border rounded-xl p-6"
              data-ocid="checkout-contact"
            >
              <SectionHeading icon={User} title="Contact Information" />
              <div>
                <Label htmlFor="email" className="text-foreground/80 text-sm">
                  Email Address <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="mt-1.5 bg-input border-border"
                  data-ocid="checkout-email"
                />
                <FieldError msg={errors.email} />
              </div>
            </motion.div>

            {/* Shipping Address */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-xl p-6"
              data-ocid="checkout-shipping"
            >
              <SectionHeading icon={MapPin} title="Shipping Address" />
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label
                    htmlFor="fullName"
                    className="text-foreground/80 text-sm"
                  >
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="fullName"
                    placeholder="Jane Smith"
                    value={values.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    className="mt-1.5 bg-input border-border"
                    data-ocid="checkout-fullname"
                  />
                  <FieldError msg={errors.fullName} />
                </div>
                <div>
                  <Label
                    htmlFor="street"
                    className="text-foreground/80 text-sm"
                  >
                    Street Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="street"
                    placeholder="123 Main Street, Apt 4B"
                    value={values.street}
                    onChange={(e) => handleChange("street", e.target.value)}
                    className="mt-1.5 bg-input border-border"
                    data-ocid="checkout-street"
                  />
                  <FieldError msg={errors.street} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label
                      htmlFor="city"
                      className="text-foreground/80 text-sm"
                    >
                      City <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="city"
                      placeholder="San Francisco"
                      value={values.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      className="mt-1.5 bg-input border-border"
                      data-ocid="checkout-city"
                    />
                    <FieldError msg={errors.city} />
                  </div>
                  <div>
                    <Label
                      htmlFor="state"
                      className="text-foreground/80 text-sm"
                    >
                      State <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="state"
                      placeholder="CA"
                      value={values.state}
                      onChange={(e) => handleChange("state", e.target.value)}
                      className="mt-1.5 bg-input border-border"
                      data-ocid="checkout-state"
                    />
                    <FieldError msg={errors.state} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label
                      htmlFor="postalCode"
                      className="text-foreground/80 text-sm"
                    >
                      Postal Code <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="postalCode"
                      placeholder="94105"
                      value={values.postalCode}
                      onChange={(e) =>
                        handleChange("postalCode", e.target.value)
                      }
                      className="mt-1.5 bg-input border-border"
                      data-ocid="checkout-postal"
                    />
                    <FieldError msg={errors.postalCode} />
                  </div>
                  <div>
                    <Label
                      htmlFor="country"
                      className="text-foreground/80 text-sm"
                    >
                      Country
                    </Label>
                    <Input
                      id="country"
                      value={values.country}
                      readOnly
                      className="mt-1.5 bg-secondary border-border text-muted-foreground cursor-default"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Payment */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-card border border-border rounded-xl p-6"
              data-ocid="checkout-payment"
            >
              <SectionHeading icon={CreditCard} title="Payment Details" />

              <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-lg px-3 py-2 mb-5">
                <Lock className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <p className="text-xs text-primary/90">
                  Test card:{" "}
                  <span className="font-mono font-semibold">
                    4242 4242 4242 4242
                  </span>{" "}
                  · Any future date · Any 3-digit CVV
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label
                    htmlFor="cardNumber"
                    className="text-foreground/80 text-sm"
                  >
                    Card Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="cardNumber"
                    placeholder="4242 4242 4242 4242"
                    value={values.cardNumber}
                    onChange={(e) => handleChange("cardNumber", e.target.value)}
                    className="mt-1.5 bg-input border-border font-mono tracking-wider"
                    inputMode="numeric"
                    data-ocid="checkout-card-number"
                  />
                  <FieldError msg={errors.cardNumber} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label
                      htmlFor="expiry"
                      className="text-foreground/80 text-sm"
                    >
                      Expiry (MM/YY) <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="expiry"
                      placeholder="12/27"
                      value={values.expiry}
                      onChange={(e) => handleChange("expiry", e.target.value)}
                      className="mt-1.5 bg-input border-border font-mono"
                      inputMode="numeric"
                      data-ocid="checkout-expiry"
                    />
                    <FieldError msg={errors.expiry} />
                  </div>
                  <div>
                    <Label htmlFor="cvv" className="text-foreground/80 text-sm">
                      CVV <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      value={values.cvv}
                      onChange={(e) => handleChange("cvv", e.target.value)}
                      className="mt-1.5 bg-input border-border font-mono"
                      inputMode="numeric"
                      data-ocid="checkout-cvv"
                    />
                    <FieldError msg={errors.cvv} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Order Summary Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div
              className="bg-card border border-border rounded-xl p-6 sticky top-24"
              data-ocid="checkout-order-summary"
            >
              <h2 className="text-base font-display font-bold text-foreground mb-4">
                Order Summary
              </h2>

              {/* Items */}
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto scrollbar-thin pr-1">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-3 items-start">
                    <div className="w-12 h-12 rounded-lg bg-muted overflow-hidden flex-shrink-0">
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
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-foreground line-clamp-1">
                        {item.product.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Qty {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-foreground whitespace-nowrap">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
                {items.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    Your cart is empty.
                  </p>
                )}
              </div>

              <Separator className="mb-4" />

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-foreground/80">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-foreground/80">
                  <span>Shipping</span>
                  <span>
                    {shipping === 0 ? (
                      <span className="text-success">Free</span>
                    ) : (
                      formatPrice(shipping)
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-foreground/80">
                  <span>Tax (8%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-base text-foreground pt-1">
                  <span>Total</span>
                  <span className="text-gradient-blue">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full mt-6 font-semibold"
                disabled={isSubmitting}
                data-ocid="checkout-place-order-btn"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Processing…
                  </span>
                ) : (
                  <>
                    <Lock className="w-4 h-4 mr-2" />
                    Place Order · {formatPrice(total)}
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-3">
                Simulated checkout — no real payment processed
              </p>
            </div>
          </motion.div>
        </div>
      </form>
    </div>
  );
}
