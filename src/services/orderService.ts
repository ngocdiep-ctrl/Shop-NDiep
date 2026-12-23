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
  deliveryDate: string;
  deliverySlot: string;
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

// bộ lọc nào bỏ trống thì không gửi lên
export async function fetchAllOrders(status = "", deliveryDate = ""): Promise<AdminOrder[]> {
  const params = { status: status || undefined, deliveryDate: deliveryDate || undefined };
  const { data } = await api.get<AdminOrder[]>("/orders", { params });
  return data;
}

// Khách tự hủy đơn của mình khi tiệm chưa xác nhận
export async function cancelOrder(id: number): Promise<void> {
  await api.patch(`/orders/${id}/cancel`);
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
