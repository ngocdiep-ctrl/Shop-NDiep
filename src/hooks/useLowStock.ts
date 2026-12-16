import { useEffect, useState } from "react";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";

// Hoa còn 1-5 bó. shortcut: lấy 50 mẫu đầu rồi lọc ở client, đủ cho tiệm nhỏ; nhiều hơn thì thêm tham số tồn kho phía API
export function useLowStock(): Product[] {
  const [flowers, setFlowers] = useState<Product[]>([]);
  useEffect(() => {
    getProducts({ limit: 50 }).then(
      ({ items }) => setFlowers(items.filter(({ stock }) => stock >= 1 && stock <= 5)),
      () => setFlowers([])
    );
  }, []);
  return flowers;
}
