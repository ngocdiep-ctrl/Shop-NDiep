import { useEffect, useState } from "react";
import Banner from "../components/Banner";
import CategoryList from "../components/CategoryList";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts, getCategories } from "../utils/product";
import type { SortOrder } from "../utils/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [inStock, setInStock] = useState(false);

  // Gọi dữ liệu một lần khi trang được hiển thị (mảng phụ thuộc rỗng)
  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="container status">Đang chọn những bó hoa tươi nhất...</p>;
  if (error) return <p className="container status error">{error}</p>;

  const categories = getCategories(products);
  const visible = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
    inStockOnly: inStock,
  });
  // BTVN Lab 2: tính từ toàn bộ danh sách, không phụ thuộc bộ lọc
  const lowStock = products.filter(({ stock }) => stock >= 1 && stock <= 5);

  return (
    <>
      <Banner />
      <CategoryList categories={categories} />
      <div id="products">
        <SearchBar
          keyword={keyword}
          category={category}
          sort={sort}
          inStock={inStock}
          categories={categories}
          onKeywordChange={setKeyword}
          onCategoryChange={setCategory}
          onSortChange={setSort}
          onInStockChange={setInStock}
        />
        <ProductList title="Mẫu hoa tươi" items={visible} />
      </div>
      {lowStock.length > 0 && <ProductList title="Sản phẩm sắp hết hàng" items={lowStock} />}
    </>
  );
}
