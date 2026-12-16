import { useEffect, useMemo, useState } from "react";
import Banner from "../components/Banner";
import CategoryList from "../components/CategoryList";
import Pagination from "../components/Pagination";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { useLowStock } from "../hooks/useLowStock";
import { useProductFilters } from "../hooks/useProductFilters";
import { getErrorMessage } from "../services/api";
import { getCategories, getProducts } from "../services/productService";
import type { Category, ProductPage, ProductQuery } from "../types/api";

const PAGE_SIZE = 8;

// Kết quả kèm theo bộ lọc đã dùng để gọi, để biết nó có còn khớp bộ lọc hiện tại không
type Outcome = { forQuery: ProductQuery; data?: ProductPage; error?: string };

export default function HomePage() {
  const { filters, change } = useProductFilters();
  const [categories, setCategories] = useState<Category[]>([]);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const lowStock = useLowStock();

  useEffect(() => {
    getCategories().then(setCategories, () => setCategories([]));
  }, []);

  const { keyword, categoryId, inStock, sort, page } = filters;
  const query = useMemo<ProductQuery>(
    () => ({
      keyword: keyword || undefined,
      categoryId: categoryId ? Number(categoryId) : undefined,
      inStock: inStock || undefined,
      sort,
      page,
      limit: PAGE_SIZE,
    }),
    [keyword, categoryId, inStock, sort, page]
  );

  // gõ xong 400ms mới gọi API
  const delayed = useDebouncedValue(query, 400);

  useEffect(() => {
    let stale = false;
    getProducts(delayed).then(
      (data) => !stale && setOutcome({ forQuery: delayed, data }),
      (err) => !stale && setOutcome({ forQuery: delayed, error: getErrorMessage(err) })
    );
    return () => {
      stale = true;
    };
  }, [delayed]);

  const refreshing = outcome?.forQuery !== query;

  return (
    <>
      <Banner />
      <CategoryList categories={categories} />
      <div id="products">
        <SearchBar filters={filters} categories={categories} onChange={change} />
        {outcome?.error && <p className="container status error">{outcome.error}</p>}
        {!outcome && <p className="container status">Đang chọn những bó hoa tươi nhất...</p>}
        {outcome?.data && (
          <div className={refreshing ? "is-refreshing" : undefined}>
            <ProductList title="Mẫu hoa tươi" items={outcome.data.items} />
            <Pagination
              page={outcome.data.page}
              totalPages={outcome.data.totalPages}
              onChange={(next) => change({ page: next })}
            />
          </div>
        )}
      </div>
      {lowStock.length > 0 && <ProductList title="Sản phẩm sắp hết hàng" items={lowStock} />}
    </>
  );
}
