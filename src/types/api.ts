import type { Product } from "../data/products";

export interface Category {
  id: number;
  name: string;
}

export type ProductSort = "newest" | "price_asc" | "price_desc";

export interface ProductQuery {
  keyword?: string;
  categoryId?: number;
  inStock?: boolean;
  sort?: ProductSort;
  page?: number;
  limit?: number;
}

export interface ProductPage {
  items: Product[];
  total: number;
  page: number;
  totalPages: number;
}

export interface OrderLine {
  productId: number;
  name: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderInput {
  customerName: string;
  phone: string;
  address: string;
  deliveryDate: string; // "YYYY-MM-DD"
  deliverySlot: string;
  cardMessage: string;
  items: Pick<OrderLine, "productId" | "quantity">[];
}

export interface Order {
  id: number;
  customerName: string;
  phone: string;
  address: string;
  deliveryDate: string;
  deliverySlot: string;
  cardMessage: string | null;
  total: number;
  status: string;
  createdAt: string;
  items: OrderLine[];
}
