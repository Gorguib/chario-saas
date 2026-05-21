// ============================================
// CHARIO SAAS - Global Types
// ============================================

export type UserRole = "BUYER" | "SELLER" | "ADMIN";
export type ProductType = "PDF" | "ZIP" | "MP4" | "MP3" | "DOCX" | "IMAGE" | "OTHER";
export type ProductStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
export type OrderStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";
export type PaymentMethod = "STRIPE" | "PAYPAL" | "WAVE" | "ORANGE_MONEY" | "FREE_MONEY";
export type Currency = "XOF" | "XAF" | "EUR" | "USD" | "GNF";

// ---- User ----
export interface User {
  id: string;
  name?: string | null;
  email: string;
  image?: string | null;
  role: UserRole;
  createdAt: Date;
  store?: Store | null;
}

// ---- Store ----
export interface Store {
  id: string;
  userId: string;
  slug: string;
  name: string;
  bio?: string | null;
  bannerUrl?: string | null;
  avatarUrl?: string | null;
  themeColor: string;
  twitter?: string | null;
  instagram?: string | null;
  youtube?: string | null;
  tiktok?: string | null;
  website?: string | null;
  isVerified: boolean;
  products?: Product[];
}

// ---- Product ----
export interface Product {
  id: string;
  storeId: string;
  title: string;
  slug: string;
  description: string;
  shortDesc?: string | null;
  price: number;
  comparePrice?: number | null;
  currency: Currency;
  type: ProductType;
  status: ProductStatus;
  isFree: boolean;
  isPreorder: boolean;
  fileUrl?: string | null;
  previewUrl?: string | null;
  coverUrl?: string | null;
  categories: string[];
  tags: string[];
  totalSales: number;
  totalRevenue: number;
  viewCount: number;
  rating: number;
  reviewCount: number;
  createdAt: Date;
  updatedAt: Date;
  store?: Store;
  reviews?: Review[];
}

// ---- Order ----
export interface Order {
  id: string;
  buyerId: string;
  status: OrderStatus;
  total: number;
  currency: Currency;
  paymentMethod: PaymentMethod;
  paymentRef?: string | null;
  customerEmail: string;
  customerName?: string | null;
  createdAt: Date;
  items: OrderItem[];
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  price: number;
  quantity: number;
  product?: Product;
}

// ---- Review ----
export interface Review {
  id: string;
  productId: string;
  buyerName: string;
  rating: number;
  comment?: string | null;
  createdAt: Date;
}

// ---- Payment Payloads ----
export interface WavePaymentPayload {
  amount: number;
  currency: string;
  error_url: string;
  success_url: string;
  checkout_status_url: string;
  client_reference: string;
}

export interface WavePaymentResponse {
  wave_launch_url: string;
  id: string;
  checkout_status: "pending" | "complete" | "expired";
  client_reference: string;
  amount: string;
  currency: string;
}

export interface OrangeMoneyPayload {
  merchant_key: string;
  currency: string;
  order_id: string;
  amount: number;
  return_url: string;
  cancel_url: string;
  notif_url: string;
  lang: string;
  reference: string;
}

export interface FreeMoneyPayload {
  amount: number;
  phone: string;
  reference: string;
  callback_url: string;
  description?: string;
}

// ---- API Response ----
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ---- Marketplace Filters ----
export interface MarketplaceFilters {
  search?: string;
  category?: string;
  type?: ProductType;
  minPrice?: number;
  maxPrice?: number;
  isFree?: boolean;
  sort?: "newest" | "popular" | "price_asc" | "price_desc" | "rating";
  page?: number;
  limit?: number;
}

// ---- Dashboard Stats ----
export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalVisitors: number;
  conversionRate: number;
  revenueChange: number;
  ordersChange: number;
  visitorsChange: number;
  recentOrders: Order[];
  topProducts: Product[];
}
