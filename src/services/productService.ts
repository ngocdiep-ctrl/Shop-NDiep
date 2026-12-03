import type { Product } from "../data/products";

// Chưa có back-end: Vite phục vụ file trong public/ nên gọi fetch giống hệt gọi API.
// Buổi 7 chỉ cần sửa file này để chuyển sang API thật.
const DATA_URL = "/data/products.json";

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(DATA_URL);
  if (!res.ok) throw new Error(`Không tải được danh sách hoa tươi (mã lỗi ${res.status})`);
  return res.json();
}

export async function getProductById(id: number): Promise<Product | undefined> {
  const all = await getProducts();
  return all.find((p) => p.id === id);
}
