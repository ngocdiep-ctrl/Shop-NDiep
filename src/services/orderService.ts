import { api } from "./api";
import type { Order, OrderInput } from "../types/api";

export async function placeOrder(input: OrderInput): Promise<Order> {
  const { data } = await api.post<Order>("/orders", input);
  return data;
}

export async function fetchOrder(id: number): Promise<Order> {
  const { data } = await api.get<Order>(`/orders/${id}`);
  return data;
}

export interface OrderSummary {
  id: number;
  total: number;
  status: string;
  createdAt: string;
}

export interface AdminOrder extends OrderSummary {
  customerName?: string;
}

export const ORDER_STATUSES = ["pending", "confirmed", "shipping", "done", "cancelled"];

export async function fetchMyOrders(): Promise<OrderSummary[]> {
  const { data } = await api.get<OrderSummary[]>("/orders/my");
  return data;
}

export async function fetchAllOrders(status = ""): Promise<AdminOrder[]> {
  const { data } = await api.get<AdminOrder[]>("/orders", { params: status ? { status } : {} });
  return data;
}

export async function setOrderStatus(id: number, status: string): Promise<void> {
  await api.patch(`/orders/${id}/status`, { status });
}

export function describeStatus(status: string): string {
  switch (status) {
    case "pending":
      return "Chờ xác nhận";
    case "confirmed":
      return "Tiệm đã xác nhận";
    case "shipping":
      return "Đang trên đường giao";
    case "done":
      return "Đã giao xong";
    case "cancelled":
      return "Đơn đã hủy";
    default:
      return status;
  }
}
