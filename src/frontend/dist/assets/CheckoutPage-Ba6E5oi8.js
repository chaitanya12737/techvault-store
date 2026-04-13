import { c as createLucideIcon, M as useCart, q as useNavigate, r as reactExports, j as jsxRuntimeExports, W as User, I as Input, E as Separator, B as Button } from "./index-BYyOxG-Z.js";
import { L as Label } from "./label-hX4_y2_Z.js";
import { m as motion } from "./proxy-bYNBd8EI.js";
import { M as MapPin } from "./map-pin-IUR0SSyA.js";
import { C as CreditCard } from "./credit-card-CmSrFTAI.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode);
function formatPrice(n) {
  return `$${n.toFixed(2)}`;
}
const SHIPPING_COST = 9.99;
const TAX_RATE = 0.08;
function validate(values) {
  const errors = {};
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
function formatCardNumber(v) {
  return v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}
function formatExpiry(v) {
  const digits = v.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
}
function FieldError({ msg }) {
  if (!msg) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", role: "alert", children: msg });
}
function SectionHeading({
  icon: Icon,
  title
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-display font-bold text-foreground", children: title })
  ] });
}
function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const shipping = subtotal >= 50 ? 0 : SHIPPING_COST;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;
  const [values, setValues] = reactExports.useState({
    email: "",
    fullName: "",
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "United States",
    cardNumber: "",
    expiry: "",
    cvv: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const [isSubmitting, setIsSubmitting] = reactExports.useState(false);
  function handleChange(field, raw) {
    let value = raw;
    if (field === "cardNumber") value = formatCardNumber(raw);
    if (field === "expiry") value = formatExpiry(raw);
    if (field === "cvv") value = raw.replace(/\D/g, "").slice(0, 4);
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: void 0 }));
    }
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(values);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    const orderNum = `TV-${(/* @__PURE__ */ new Date()).getFullYear()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    clearCart();
    navigate({ to: "/checkout/success", search: { order: orderNum } });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10 max-w-6xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.h1,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        className: "text-3xl font-display font-bold text-foreground mb-8",
        children: "Checkout"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("form", { onSubmit: handleSubmit, noValidate: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-5 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-3 flex flex-col gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.05 },
            className: "bg-card border border-border rounded-xl p-6",
            "data-ocid": "checkout-contact",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { icon: User, title: "Contact Information" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "email", className: "text-foreground/80 text-sm", children: [
                  "Email Address ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "email",
                    type: "email",
                    placeholder: "you@example.com",
                    value: values.email,
                    onChange: (e) => handleChange("email", e.target.value),
                    className: "mt-1.5 bg-input border-border",
                    "data-ocid": "checkout-email"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.email })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.1 },
            className: "bg-card border border-border rounded-xl p-6",
            "data-ocid": "checkout-shipping",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { icon: MapPin, title: "Shipping Address" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "fullName",
                      className: "text-foreground/80 text-sm",
                      children: [
                        "Full Name ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "fullName",
                      placeholder: "Jane Smith",
                      value: values.fullName,
                      onChange: (e) => handleChange("fullName", e.target.value),
                      className: "mt-1.5 bg-input border-border",
                      "data-ocid": "checkout-fullname"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.fullName })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "street",
                      className: "text-foreground/80 text-sm",
                      children: [
                        "Street Address ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "street",
                      placeholder: "123 Main Street, Apt 4B",
                      value: values.street,
                      onChange: (e) => handleChange("street", e.target.value),
                      className: "mt-1.5 bg-input border-border",
                      "data-ocid": "checkout-street"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.street })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Label,
                      {
                        htmlFor: "city",
                        className: "text-foreground/80 text-sm",
                        children: [
                          "City ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "city",
                        placeholder: "San Francisco",
                        value: values.city,
                        onChange: (e) => handleChange("city", e.target.value),
                        className: "mt-1.5 bg-input border-border",
                        "data-ocid": "checkout-city"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.city })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Label,
                      {
                        htmlFor: "state",
                        className: "text-foreground/80 text-sm",
                        children: [
                          "State ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "state",
                        placeholder: "CA",
                        value: values.state,
                        onChange: (e) => handleChange("state", e.target.value),
                        className: "mt-1.5 bg-input border-border",
                        "data-ocid": "checkout-state"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.state })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Label,
                      {
                        htmlFor: "postalCode",
                        className: "text-foreground/80 text-sm",
                        children: [
                          "Postal Code ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "postalCode",
                        placeholder: "94105",
                        value: values.postalCode,
                        onChange: (e) => handleChange("postalCode", e.target.value),
                        className: "mt-1.5 bg-input border-border",
                        "data-ocid": "checkout-postal"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.postalCode })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "country",
                        className: "text-foreground/80 text-sm",
                        children: "Country"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "country",
                        value: values.country,
                        readOnly: true,
                        className: "mt-1.5 bg-secondary border-border text-muted-foreground cursor-default"
                      }
                    )
                  ] })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.15 },
            className: "bg-card border border-border rounded-xl p-6",
            "data-ocid": "checkout-payment",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { icon: CreditCard, title: "Payment Details" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-lg px-3 py-2 mb-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3.5 h-3.5 text-primary flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-primary/90", children: [
                  "Test card:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: "4242 4242 4242 4242" }),
                  " ",
                  "· Any future date · Any 3-digit CVV"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "cardNumber",
                      className: "text-foreground/80 text-sm",
                      children: [
                        "Card Number ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "cardNumber",
                      placeholder: "4242 4242 4242 4242",
                      value: values.cardNumber,
                      onChange: (e) => handleChange("cardNumber", e.target.value),
                      className: "mt-1.5 bg-input border-border font-mono tracking-wider",
                      inputMode: "numeric",
                      "data-ocid": "checkout-card-number"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.cardNumber })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Label,
                      {
                        htmlFor: "expiry",
                        className: "text-foreground/80 text-sm",
                        children: [
                          "Expiry (MM/YY) ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "expiry",
                        placeholder: "12/27",
                        value: values.expiry,
                        onChange: (e) => handleChange("expiry", e.target.value),
                        className: "mt-1.5 bg-input border-border font-mono",
                        inputMode: "numeric",
                        "data-ocid": "checkout-expiry"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.expiry })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "cvv", className: "text-foreground/80 text-sm", children: [
                      "CVV ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "cvv",
                        placeholder: "123",
                        value: values.cvv,
                        onChange: (e) => handleChange("cvv", e.target.value),
                        className: "mt-1.5 bg-input border-border font-mono",
                        inputMode: "numeric",
                        "data-ocid": "checkout-cvv"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.cvv })
                  ] })
                ] })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.2 },
          className: "lg:col-span-2",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border rounded-xl p-6 sticky top-24",
              "data-ocid": "checkout-order-summary",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-display font-bold text-foreground mb-4", children: "Order Summary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 mb-4 max-h-64 overflow-y-auto scrollbar-thin pr-1", children: [
                  items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 items-start", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-lg bg-muted overflow-hidden flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: item.product.images[0],
                        alt: item.product.title,
                        className: "w-full h-full object-cover",
                        onError: (e) => {
                          e.target.src = "/assets/images/placeholder.svg";
                        }
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground line-clamp-1", children: item.product.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                        "Qty ",
                        item.quantity
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground whitespace-nowrap", children: formatPrice(item.product.price * item.quantity) })
                  ] }, item.productId)),
                  items.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Your cart is empty." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5 text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground/80", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatPrice(subtotal) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground/80", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: shipping === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-success", children: "Free" }) : formatPrice(shipping) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground/80", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Tax (8%)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatPrice(tax) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold text-base text-foreground pt-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-blue", children: formatPrice(total) })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    size: "lg",
                    className: "w-full mt-6 font-semibold",
                    disabled: isSubmitting,
                    "data-ocid": "checkout-place-order-btn",
                    children: isSubmitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" }),
                      "Processing…"
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 mr-2" }),
                      "Place Order · ",
                      formatPrice(total)
                    ] })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center mt-3", children: "Simulated checkout — no real payment processed" })
              ]
            }
          )
        }
      )
    ] }) })
  ] });
}
export {
  CheckoutPage as default
};
