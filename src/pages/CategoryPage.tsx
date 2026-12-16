import { Link, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { useRemote } from "../hooks/useRemote";
import { getCategories, getProducts } from "../services/productService";

// URL mang tên danh mục còn API lọc theo id, nên phải tra id trước. Không thấy tên thì trả null.
async function loadByCategoryName(name: string): Promise<Product[] | null> {
  const match = (await getCategories()).find((c) => c.name === name);
  if (!match) return null;
  // shortcut: chỉ lấy 50 mẫu đầu (giới hạn của API); danh mục lớn hơn thì thêm phân trang
  const { items } = await getProducts({ categoryId: match.id, limit: 50 });
  return items;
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
