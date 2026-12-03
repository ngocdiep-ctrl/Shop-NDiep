import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Product } from "../data/products";
import { useCart } from "../hooks/useCart";
import { useRemote } from "../hooks/useRemote";
import { getProductById } from "../services/productService";
import { formatPrice } from "../utils/format";

function DetailView({ product }: { product: Product }) {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  const buyNow = () => {
    addItem(product, qty);
    navigate("/cart");
  };

  return (
    <div className="container detail">
      <img src={product.image} alt={product.name} />

      <div className="detail-info">
        <span className="product-category">{product.category}</span>
        <h1>{product.name}</h1>
        <p className="product-price detail-price">{formatPrice(product.price)}</p>
        <p>{product.description}</p>
        <p>Còn lại {product.stock} mẫu trong ngày</p>

        {product.stock > 0 ? (
          <div className="detail-actions">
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
          </div>
        ) : (
          <span className="soldout-pill">Hết hàng</span>
        )}
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  const { id = "" } = useParams();
  const { data: product, error, loading } = useRemote(id, () => getProductById(Number(id)));

  if (loading) return <p className="container status">Đang trải hoa lên bàn...</p>;

  if (!product) {
    return (
      <div className="container status">
        <p>{error || "Mẫu hoa này không còn trong cửa hàng."}</p>
        <Link to="/" className="crumb-link">
          ← Về trang chủ
        </Link>
      </div>
    );
  }

  // key theo id để số lượng đặt về 1 khi chuyển sang mẫu khác
  return <DetailView key={product.id} product={product} />;
}
