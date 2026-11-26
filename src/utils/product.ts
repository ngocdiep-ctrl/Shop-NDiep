import type { Product } from "../data/products.ts";

export type SortOrder = "asc" | "desc";

export type ProductFilter = {
  keyword?: string;
  category?: string;
  maxPrice?: number;
  sort?: SortOrder;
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
      (filter.maxPrice === undefined || p.price <= filter.maxPrice)
  );

  if (!filter.sort) return kept;
  const dir = filter.sort === "asc" ? 1 : -1;
  return [...kept].sort((a, b) => (a.price - b.price) * dir);
}
