import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import FavoriteButton from "../components/FavoriteButton";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { useCart } from "../hooks/useCart";
import { useRemote } from "../hooks/useRemote";
import { getProductById, getProducts } from "../services/productService";
import { formatPrice } from "../utils/format";

const NO_PHOTO = "https://placehold.co/600x750?text=Shop-NDiep";

async function loadWithRelated(id: number) {
  const product = await getProductById(id);
  let related: Product[] = [];
  if (product.categoryId) {
    // lấy 4 mẫu cùng danh mục rồi bỏ chính mẫu đang xem; lỗi thì chỉ ẩn khu này
    related = await getProducts({ categoryId: product.categoryId, limit: 4 }).then(
      ({ items }) => items.filter((p) => p.id !== product.id),
      () => []
    );
  }
  return { product, related };
}

function DetailView({ product, related }: { product: Product; related: Product[] }) {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  const buyNow = () => {
    addItem(product, qty);
    navigate("/cart");
  };

  return (
    <>
      <div className="container crumb-row">
        <Link to="/" className="crumb-link">
          ← Trở lại bộ sưu tập hoa
        </Link>
      </div>

      <div className="container stem-layout">
        <div className="stem-photo">
          <img src={product.image || NO_PHOTO} alt={product.name} />
        </div>

        <div className="stem-info">
          <Link to={`/category/${encodeURIComponent(product.category)}`} className="bloom-kind kind-link">
            {product.category}
          </Link>
          <h1>{product.name}</h1>
          <p className="bloom-price stem-price">{formatPrice(product.price)}</p>
          <p className="stem-desc">{product.description}</p>

          <div className="care-notes">
            <div>
              <span>Tình trạng hoa</span>
              <strong>Còn lại {product.stock} mẫu trong ngày</strong>
            </div>
            <div>
              <span>Chăm sóc</span>
              <strong>Thay nước sạch mỗi 2 ngày, đặt nơi thoáng mát</strong>
            </div>
            <div>
              <span>Quà tặng kèm</span>
              <strong>Thiệp viết tay & gói giấy lụa cao cấp</strong>
            </div>
          </div>

          {product.stock > 0 ? (
            <div className="stem-actions">
              <input
                type="number"
                min={1}
                max={product.stock}
                value={qty}
                onChange={(e) => {
                  const typed = Number(e.target.value);
                  if (!Number.isNaN(typed)) setQty(Math.min(product.stock, Math.max(1, typed)));
                }}
              />
              <button type="button" className="btn" onClick={buyNow}>
                Mua ngay
              </button>
              <FavoriteButton product={product} withText />
            </div>
          ) : (
            <div className="stem-actions">
              <span className="soldout-pill">Hết hàng</span>
              <FavoriteButton product={product} withText />
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="related-block">
          <ProductList title="Sản phẩm cùng danh mục" items={related} />
        </div>
      )}
    </>
  );
}

export default function ProductDetailPage() {
  const { id = "" } = useParams();
  const { data, error, loading } = useRemote(id, () => loadWithRelated(Number(id)));

  if (loading) return <p className="container status">Đang trải hoa lên bàn...</p>;

  if (!data) {
    return (
      <div className="container status">
        <p className="error">{error || "Mẫu hoa này không còn trong cửa hàng."}</p>
        <Link to="/" className="crumb-link">
          ← Về trang chủ
        </Link>
      </div>
    );
  }

  // key theo id để số lượng đặt về 1 khi chuyển sang mẫu khác
  return <DetailView key={data.product.id} product={data.product} related={data.related} />;
}
