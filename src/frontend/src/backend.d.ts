import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Review {
    date: Timestamp;
    productId: ProductId;
    reviewerName: string;
    comment: string;
    rating: bigint;
}
export interface UserProfile {
    displayName: string;
    savedAddresses: Array<Address>;
    email: string;
}
export type Timestamp = bigint;
export interface Rating {
    count: bigint;
    average: number;
}
export interface Address {
    street: string;
    country: string;
    city: string;
    postalCode: string;
    fullName: string;
    state: string;
}
export interface SearchFilter {
    minRating?: number;
    sortBy?: SortOrder;
    maxPrice?: number;
    searchTerm?: string;
    category?: string;
    minPrice?: number;
}
export interface OrderItem {
    title: string;
    snapshotPrice: number;
    productId: ProductId;
    quantity: bigint;
}
export interface Order {
    id: OrderId;
    paymentStatus: PaymentStatus;
    billingAddress: Address;
    orderStatus: OrderStatus;
    owner: Principal;
    createdAt: Timestamp;
    estimatedDelivery: Timestamp;
    totalAmount: number;
    shippingAddress: Address;
    items: Array<OrderItem>;
}
export interface Cart {
    items: Array<CartItem>;
}
export type ProductId = bigint;
export interface Specification {
    key: string;
    value: string;
}
export interface CartItem {
    productId: ProductId;
    quantity: bigint;
}
export interface Product {
    id: ProductId;
    specifications: Array<Specification>;
    title: string;
    inventoryBadge?: InventoryBadge;
    inStock: boolean;
    createdAt: Timestamp;
    description: string;
    category: string;
    rating: Rating;
    price: number;
    images: Array<string>;
}
export type OrderId = bigint;
export enum InventoryBadge {
    NewArrival = "NewArrival",
    LowStock = "LowStock",
    BestSeller = "BestSeller"
}
export enum OrderStatus {
    Delivered = "Delivered",
    Processing = "Processing",
    Shipped = "Shipped"
}
export enum PaymentStatus {
    Paid = "Paid",
    Pending = "Pending"
}
export enum SortOrder {
    PriceDesc = "PriceDesc",
    PriceAsc = "PriceAsc",
    Newest = "Newest",
    Rating = "Rating"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addShippingAddress(address: Address): Promise<void>;
    addToCart(productId: ProductId, quantity: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    clearMyCart(): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMyCart(): Promise<Cart>;
    getOrder(orderId: OrderId): Promise<Order | null>;
    getProduct(id: ProductId): Promise<Product | null>;
    getProductReviews(productId: ProductId): Promise<Array<Review>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    listMyOrders(): Promise<Array<Order>>;
    listProductCategories(): Promise<Array<string>>;
    listProducts(): Promise<Array<Product>>;
    placeOrder(billingAddress: Address, shippingAddress: Address): Promise<OrderId>;
    removeFromCart(productId: ProductId): Promise<void>;
    removeShippingAddress(index: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchProducts(filter: SearchFilter): Promise<Array<Product>>;
    simulatePayment(orderId: OrderId): Promise<void>;
    updateCartQuantity(productId: ProductId, quantity: bigint): Promise<void>;
}
