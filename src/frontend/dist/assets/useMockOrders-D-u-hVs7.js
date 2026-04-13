const MOCK_ORDERS = [
  {
    id: 10042,
    orderStatus: "Delivered",
    paymentStatus: "Paid",
    createdAt: (/* @__PURE__ */ new Date("2026-03-12")).getTime(),
    estimatedDelivery: (/* @__PURE__ */ new Date("2026-03-19")).getTime(),
    totalAmount: 1299.99,
    items: [
      {
        productId: 1,
        title: 'TechVault Pro Laptop 15"',
        price: 1199.99,
        quantity: 1,
        image: "/assets/images/placeholder.svg"
      },
      {
        productId: 5,
        title: "USB-C Hub 7-in-1",
        price: 49.99,
        quantity: 2,
        image: "/assets/images/placeholder.svg"
      }
    ],
    shippingAddress: {
      fullName: "Alex Johnson",
      line1: "123 Innovation Drive",
      line2: "Suite 400",
      city: "San Francisco",
      state: "CA",
      postalCode: "94105",
      country: "United States"
    },
    billingAddress: {
      fullName: "Alex Johnson",
      line1: "123 Innovation Drive",
      line2: "Suite 400",
      city: "San Francisco",
      state: "CA",
      postalCode: "94105",
      country: "United States"
    }
  },
  {
    id: 10037,
    orderStatus: "Shipped",
    paymentStatus: "Paid",
    createdAt: (/* @__PURE__ */ new Date("2026-03-28")).getTime(),
    estimatedDelivery: (/* @__PURE__ */ new Date("2026-04-04")).getTime(),
    totalAmount: 349,
    items: [
      {
        productId: 3,
        title: "Wireless Noise-Cancelling Headphones",
        price: 299,
        quantity: 1,
        image: "/assets/images/placeholder.svg"
      },
      {
        productId: 8,
        title: "Headphone Case Premium",
        price: 49.99,
        quantity: 1,
        image: "/assets/images/placeholder.svg"
      }
    ],
    shippingAddress: {
      fullName: "Alex Johnson",
      line1: "123 Innovation Drive",
      city: "San Francisco",
      state: "CA",
      postalCode: "94105",
      country: "United States"
    },
    billingAddress: {
      fullName: "Alex Johnson",
      line1: "123 Innovation Drive",
      city: "San Francisco",
      state: "CA",
      postalCode: "94105",
      country: "United States"
    }
  },
  {
    id: 10029,
    orderStatus: "Processing",
    paymentStatus: "Paid",
    createdAt: (/* @__PURE__ */ new Date("2026-04-08")).getTime(),
    estimatedDelivery: (/* @__PURE__ */ new Date("2026-04-16")).getTime(),
    totalAmount: 89.98,
    items: [
      {
        productId: 11,
        title: "MagSafe Wireless Charger 15W",
        price: 44.99,
        quantity: 2,
        image: "/assets/images/placeholder.svg"
      }
    ],
    shippingAddress: {
      fullName: "Alex Johnson",
      line1: "456 Market Street",
      city: "San Francisco",
      state: "CA",
      postalCode: "94103",
      country: "United States"
    },
    billingAddress: {
      fullName: "Alex Johnson",
      line1: "456 Market Street",
      city: "San Francisco",
      state: "CA",
      postalCode: "94103",
      country: "United States"
    }
  }
];
export {
  MOCK_ORDERS as M
};
