import type { Product, Review, SearchFilter } from "@/types";
import { useQuery } from "@tanstack/react-query";

// Canonical sample products that power all pages until the backend returns real data
export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Sony WH-1000XM5 Wireless Headphones",
    category: "Audio",
    description:
      "Industry-leading noise cancellation with 30-hour battery life and ultra-comfortable design for all-day wear.",
    price: 349.99,
    images: [
      "/assets/images/product-headphones.jpg",
      "/assets/images/product-headphones-2.jpg",
    ],
    rating: { average: 4.8, count: 2341 },
    inventoryBadge: "BestSeller",
    specifications: [
      { key: "Driver Size", value: "30mm" },
      { key: "Frequency Response", value: "4Hz–40kHz" },
      { key: "Battery Life", value: "30 hours" },
      { key: "Weight", value: "250g" },
      { key: "Connectivity", value: "Bluetooth 5.2, NFC" },
    ],
    inStock: true,
    createdAt: Date.now() - 86400000 * 60,
  },
  {
    id: 2,
    title: 'Apple MacBook Pro 14" M3 Pro',
    category: "Laptops",
    description:
      "Supercharged by M3 Pro chip with up to 18 hours of battery life and a stunning Liquid Retina XDR display.",
    price: 1999.0,
    images: ["/assets/images/product-laptop.jpg"],
    rating: { average: 4.9, count: 876 },
    inventoryBadge: "BestSeller",
    specifications: [
      { key: "Chip", value: "Apple M3 Pro" },
      { key: "RAM", value: "18GB Unified Memory" },
      { key: "Storage", value: "512GB SSD" },
      { key: "Display", value: '14.2" Liquid Retina XDR' },
      { key: "Battery", value: "Up to 18 hours" },
    ],
    inStock: true,
    createdAt: Date.now() - 86400000 * 30,
  },
  {
    id: 3,
    title: "Samsung Galaxy S24 Ultra",
    category: "Smartphones",
    description:
      "The ultimate Galaxy experience with integrated S Pen, 200MP camera, and titanium build.",
    price: 1299.99,
    images: ["/assets/images/product-phone.jpg"],
    rating: { average: 4.7, count: 1543 },
    inventoryBadge: "NewArrival",
    specifications: [
      { key: "Display", value: '6.8" Dynamic AMOLED 2X' },
      { key: "Camera", value: "200MP + 12MP + 10MP + 50MP" },
      { key: "Battery", value: "5000mAh" },
      { key: "RAM", value: "12GB" },
      { key: "Storage", value: "256GB" },
    ],
    inStock: true,
    createdAt: Date.now() - 86400000 * 10,
  },
  {
    id: 4,
    title: 'LG C3 OLED 55" 4K Smart TV',
    category: "TVs",
    description:
      "Perfect blacks and infinite contrast with Dolby Vision IQ, G-Sync, and 120Hz refresh rate for gaming.",
    price: 1296.99,
    images: ["/assets/images/product-tv.jpg"],
    rating: { average: 4.6, count: 632 },
    inventoryBadge: "LowStock",
    specifications: [
      { key: "Panel", value: "OLED evo" },
      { key: "Resolution", value: "4K Ultra HD (3840×2160)" },
      { key: "Refresh Rate", value: "120Hz" },
      { key: "HDR", value: "Dolby Vision IQ, HDR10" },
      { key: "Smart TV", value: "webOS 23" },
    ],
    inStock: true,
    createdAt: Date.now() - 86400000 * 45,
  },
  {
    id: 5,
    title: "DJI Mini 4 Pro Drone",
    category: "Cameras",
    description:
      "Professional-grade aerial footage in an ultra-lightweight 249g package with 4K HDR video.",
    price: 759.0,
    images: ["/assets/images/product-drone.jpg"],
    rating: { average: 4.7, count: 421 },
    inventoryBadge: "NewArrival",
    specifications: [
      { key: "Weight", value: "249g" },
      { key: "Max Video", value: "4K/60fps HDR" },
      { key: "Flight Time", value: "34 minutes" },
      { key: "Range", value: "20km (O4)" },
      { key: "Obstacle Sensing", value: "Omnidirectional" },
    ],
    inStock: true,
    createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: 6,
    title: "Logitech MX Master 3S Mouse",
    category: "Accessories",
    description:
      "Advanced wireless mouse with near-silent clicks, ultra-precise scroll wheel, and multi-device connectivity.",
    price: 99.99,
    images: ["/assets/images/product-mouse.jpg"],
    rating: { average: 4.8, count: 3210 },
    inventoryBadge: null,
    specifications: [
      { key: "Sensor", value: "Darkfield 8000 DPI" },
      { key: "Battery", value: "70 days on full charge" },
      { key: "Connectivity", value: "Bluetooth, USB Logi Bolt" },
      { key: "Buttons", value: "7 programmable" },
      { key: "OS", value: "Windows, macOS, Linux" },
    ],
    inStock: true,
    createdAt: Date.now() - 86400000 * 90,
  },
  {
    id: 7,
    title: 'iPad Pro 11" M4 Wi-Fi 256GB',
    category: "Tablets",
    description:
      "Impossibly thin with the most advanced display and the powerhouse M4 chip for pro-level creativity.",
    price: 999.0,
    images: ["/assets/images/product-tablet.jpg"],
    rating: { average: 4.9, count: 543 },
    inventoryBadge: "NewArrival",
    specifications: [
      { key: "Chip", value: "Apple M4" },
      { key: "Display", value: '11" Ultra Retina XDR OLED' },
      { key: "Storage", value: "256GB" },
      { key: "Camera", value: "12MP Wide + 10MP Ultra Wide" },
      { key: "Battery", value: "Up to 10 hours" },
    ],
    inStock: true,
    createdAt: Date.now() - 86400000 * 7,
  },
  {
    id: 8,
    title: "Anker PowerBank 26800mAh",
    category: "Accessories",
    description:
      "Massive 26800mAh capacity with 65W fast charging for laptops, phones, and tablets simultaneously.",
    price: 79.99,
    images: ["/assets/images/product-powerbank.jpg"],
    rating: { average: 4.5, count: 1876 },
    inventoryBadge: "LowStock",
    specifications: [
      { key: "Capacity", value: "26800mAh" },
      { key: "Max Output", value: "65W USB-C" },
      { key: "Ports", value: "2x USB-C, 1x USB-A" },
      { key: "Weight", value: "595g" },
      { key: "Recharge Time", value: "~3 hours" },
    ],
    inStock: true,
    createdAt: Date.now() - 86400000 * 120,
  },
];

export const SAMPLE_REVIEWS: Review[] = [
  {
    id: 1,
    productId: 1,
    authorName: "Marcus Chen",
    rating: 5,
    title: "Best headphones I've ever owned",
    body: "The noise cancellation is absolutely phenomenal. I use these daily on my commute and they block everything out perfectly. Sound quality is top-notch too.",
    createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: 2,
    productId: 1,
    authorName: "Sarah Kimble",
    rating: 5,
    title: "Worth every penny",
    body: "Upgraded from the XM4s and the improvements are real. More comfortable for long sessions and the ANC is noticeably better.",
    createdAt: Date.now() - 86400000 * 12,
  },
  {
    id: 3,
    productId: 1,
    authorName: "David Park",
    rating: 4,
    title: "Great but touch controls take getting used to",
    body: "Sound and ANC are flawless. The touch controls on the earcup are a bit finicky at first but you adapt quickly.",
    createdAt: Date.now() - 86400000 * 20,
  },
  {
    id: 4,
    productId: 2,
    authorName: "Alex Rivera",
    rating: 5,
    title: "M3 Pro is a beast",
    body: "Coming from an Intel MBP this is night and day. Everything is instant, battery lasts all day, and the display is gorgeous.",
    createdAt: Date.now() - 86400000 * 8,
  },
  {
    id: 5,
    productId: 3,
    authorName: "Priya Mehta",
    rating: 5,
    title: "Camera is unreal",
    body: "The 200MP mode captures insane detail. Night photography has improved massively over previous generations.",
    createdAt: Date.now() - 86400000 * 3,
  },
];

export const SAMPLE_CATEGORIES = [
  "All",
  "Audio",
  "Laptops",
  "Smartphones",
  "TVs",
  "Cameras",
  "Tablets",
  "Accessories",
];

function applyFilter(products: Product[], filter: SearchFilter): Product[] {
  let result = [...products];
  if (filter.searchTerm) {
    const term = filter.searchTerm.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term),
    );
  }
  if (filter.category && filter.category !== "All") {
    result = result.filter((p) => p.category === filter.category);
  }
  if (filter.minPrice !== undefined)
    result = result.filter((p) => p.price >= filter.minPrice!);
  if (filter.maxPrice !== undefined)
    result = result.filter((p) => p.price <= filter.maxPrice!);
  if (filter.minRating !== undefined)
    result = result.filter((p) => p.rating.average >= filter.minRating!);

  switch (filter.sortBy) {
    case "PriceAsc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "PriceDesc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "RatingDesc":
      result.sort((a, b) => b.rating.average - a.rating.average);
      break;
    case "Newest":
      result.sort((a, b) => b.createdAt - a.createdAt);
      break;
  }
  return result;
}

export function useProducts(filter?: SearchFilter) {
  return useQuery<Product[]>({
    queryKey: ["products", filter],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 400));
      return filter ? applyFilter(SAMPLE_PRODUCTS, filter) : SAMPLE_PRODUCTS;
    },
    staleTime: 60_000,
  });
}

export function useProduct(id: number) {
  return useQuery<Product | null>({
    queryKey: ["product", id],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      return SAMPLE_PRODUCTS.find((p) => p.id === id) ?? null;
    },
    staleTime: 60_000,
  });
}

export function useProductReviews(productId: number) {
  return useQuery<Review[]>({
    queryKey: ["reviews", productId],
    queryFn: async () =>
      SAMPLE_REVIEWS.filter((r) => r.productId === productId),
    staleTime: 300_000,
  });
}

export function useCategories() {
  return useQuery<string[]>({
    queryKey: ["categories"],
    queryFn: async () => SAMPLE_CATEGORIES,
    staleTime: 300_000,
  });
}
