import { Link, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { useRemote } from "../hooks/useRemote";
import { getProducts } from "../services/productService";
import { filterProducts } from "../utils/product";

// Không có mẫu nào mang tên danh mục này thì coi như danh mục không tồn tại, trả null
async function loadByCategoryName(name: string): Promise<Product[] | null> {
  const items = filterProducts(await getProducts(), { category: name });
  return items.length ? items : null;
}

export default function CategoryPage() {
  const { name = "" } = useParams();
  const categoryName = decodeURIComponent(name);
  const { data, error, loading } = useRemote(categoryName, () => loadByCategoryName(categoryName));

  if (loading) return <p className="container status">Đang chọn hoa trong danh mục...</p>;
  if (error) return <p className="container status error">{error}</p>;
  if (!data) return <p className="container status error">{`Chưa có danh mục "${categoryName}"`}</p>;

  return (
    <>
      <div className="container crumb-row">
        <Link to="/" className="crumb-link">
          ← Tất cả mẫu hoa
        </Link>
      </div>
      <ProductList title={`Danh mục: ${categoryName}`} items={data} />
    </>
  );
}
