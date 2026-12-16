import { useSearchParams } from "react-router";
import type { ProductSort } from "../types/api";

export type Filters = {
  keyword: string;
  categoryId: string;
  sort: ProductSort;
  inStock: boolean;
  page: number;
};

const SORT_VALUES: readonly string[] = ["newest", "price_asc", "price_desc"];

// Đọc bộ lọc từ query string, giá trị lạ thì rơi về mặc định
export function readFilters(q: URLSearchParams): Filters {
  const rawSort = q.get("sort") ?? "";
  return {
    keyword: q.get("keyword") ?? "",
    categoryId: q.get("categoryId") ?? "",
    sort: (SORT_VALUES.includes(rawSort) ? rawSort : "newest") as ProductSort,
    inStock: q.get("inStock") === "1",
    page: Math.max(1, parseInt(q.get("page") ?? "", 10) || 1),
  };
}

export function useProductFilters() {
  const [query, setQuery] = useSearchParams();

  // Đổi bất kỳ bộ lọc nào ngoài page thì về trang 1
  function change(patch: Partial<Filters>) {
    setQuery(
      (old) => {
        const next = new URLSearchParams(old);
        if (patch.page === undefined) next.delete("page");
        const entries: [string, string][] = [];
        if ("keyword" in patch) entries.push(["keyword", patch.keyword ?? ""]);
        if ("categoryId" in patch) entries.push(["categoryId", patch.categoryId ?? ""]);
        if ("sort" in patch) entries.push(["sort", patch.sort === "newest" ? "" : (patch.sort ?? "")]);
        if ("inStock" in patch) entries.push(["inStock", patch.inStock ? "1" : ""]);
        if ("page" in patch) entries.push(["page", patch.page === 1 ? "" : String(patch.page)]);
        for (const [k, v] of entries) {
          if (v) next.set(k, v);
          else next.delete(k);
        }
        return next;
      },
      { replace: true }
    );
  }

  return { filters: readFilters(query), change };
}
