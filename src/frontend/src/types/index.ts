export type InventoryBadgeType = "NewArrival" | "BestSeller" | "LowStock";

export interface ProductRating {
  average: number;
  count: number;
}

export interface ProductSpec {
  key: string;
  value: string;
}

export interface Product {
  id: number;
  title: string;
  category: string;
  description: string;
  price: number;
  images: string[];
  rating: ProductRating;
  inventoryBadge: InventoryBadgeType | null;
  specifications: ProductSpec[];
  inStock: boolean;
  createdAt: number;
}

export interface Review {
  id: number;
  productId: number;
  authorName: string;
  rating: number;
  title: string;
  body: string;
  createdAt: number;
}

export interface CartItem {
  productId: number;
  quantity: number;
  product?: Product;
}

export interface Cart {
  items: CartItem[];
}

export interface Address {
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export type PaymentStatus = "Pending" | "Paid";
export type OrderStatus = "Processing" | "Shipped" | "Delivered";

export interface OrderItem {
  productId: number;
  title: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: number;
  items: OrderItem[];
  billingAddress: Address;
  shippingAddress: Address;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  estimatedDelivery: number;
  createdAt: number;
  totalAmount: number;
}

export type SortOrder = "PriceAsc" | "PriceDesc" | "RatingDesc" | "Newest";

export interface SearchFilter {
  searchTerm?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  sortBy?: SortOrder;
}

export interface UserProfile {
  principal: string;
  displayName: string;
  email: string;
  shippingAddresses: Address[];
  createdAt: number;
}
