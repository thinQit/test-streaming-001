export interface Product {
  id: string;
  title?: string;
  slug?: string;
  description?: string;
  categoryId?: string;
  variants?: unknown[];
  price?: number;
  currency?: string;
  images?: unknown[];
  inventory?: number;
  metadata?: Record<string, unknown>;
}

export interface Category {
  id: string;
  name?: string;
  slug?: string;
  description?: string;
  order?: number;
}

export interface User {
  id: string;
  email?: string;
  passwordHash?: string;
  name?: string;
  phone?: string;
  addresses?: unknown[];
  roles?: unknown[];
}

export interface Cart {
  id: string;
  userId?: string;
  items?: unknown[];
  subtotal?: number;
  currency?: string;
  updatedAt?: string;
}

export interface Order {
  id: string;
  userId?: string;
  items?: unknown[];
  total?: number;
  currency?: string;
  status?: string;
  shippingAddress?: Record<string, unknown>;
  billingAddress?: Record<string, unknown>;
  paymentIntentId?: string;
  createdAt?: string;
}

export interface Address {
  id: string;
  userId?: string;
  fullName?: string;
  line1?: string;
  line2?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
}

export interface Payment {
  id: string;
  orderId?: string;
  provider?: string;
  status?: string;
  amount?: number;
  currency?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ApiResponse<T> {
  data: T;
  error?: string;
}
