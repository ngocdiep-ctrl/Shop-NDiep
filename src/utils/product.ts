import type { Product } from "../data/products.ts";

export type SortOrder = "asc" | "desc";

export type ProductFilter = {
  keyword?: string;
  category?: string;
  maxPrice?: number;
  sort?: SortOrder;
  inStockOnly?: boolean; // true: bỏ hoa hết hàng
};

export function getCategories(products: Product[]): string[] {
  return [...new Set(products.map((p) => p.category))];
}

export function filterProducts(
  products: Product[],
  filter: ProductFilter = {}
): Product[] {
  const needle = (filter.keyword ?? "").trim().toLowerCase();

  const kept = products.filter(
    (p) =>
      p.name.toLowerCase().includes(needle) &&
      (!filter.category || p.category === filter.category) &&
      (filter.maxPrice === undefined || p.price <= filter.maxPrice) &&
      (!filter.inStockOnly || p.stock > 0)
  );

  if (!filter.sort) return kept;
  const dir = filter.sort === "asc" ? 1 : -1;
  return [...kept].sort((a, b) => (a.price - b.price) * dir);
}

// Hoa có giá nằm trong đoạn [min, max]; nhập ngược min/max vẫn hiểu đúng
export function searchByPriceRange(
  products: Product[],
  min: number,
  max: number
): Product[] {
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  return products.filter(({ price }) => lo <= price && price <= hi);
}

// Đếm số mẫu hoa theo từng danh mục, ví dụ { "Hoa hồng": 3 }
export function groupByCategory(products: Product[]): Record<string, number> {
  const tally: Record<string, number> = {};
  for (const { category } of products) {
    tally[category] = (tally[category] || 0) + 1;
  }
  return tally;
}
