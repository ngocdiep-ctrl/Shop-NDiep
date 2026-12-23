import { Link } from "react-router";
import type { Product } from "../data/products";
import { useCart } from "../hooks/useCart";
import FavoriteButton from "./FavoriteButton";
import { formatPrice } from "../utils/format";

const NO_PHOTO = "https://placehold.co/400x500?text=Shop-NDiep";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const soldOut = product.stock === 0;
  const href = `/products/${product.id}`;

  return (
    <article className="product-card">
      <Link to={href} className="bloom-frame">
        <img src={product.image || NO_PHOTO} alt={product.name} />
        {soldOut && <span className="sold-out-tag">Hết hàng</span>}
      </Link>
      {/* nằm ngoài Link vì không được lồng nút trong thẻ a */}
      <FavoriteButton product={product} />

      <div className="bloom-info">
        <span className="bloom-kind">{product.category}</span>
        <Link to={href} className="bloom-name">
          <h3>{product.name}</h3>
        </Link>
        <p className="bloom-price">{formatPrice(product.price)}</p>
        <button type="button" className="btn" disabled={soldOut} onClick={() => addItem(product)}>
          {soldOut ? "Tạm hết hoa" : "Thêm vào giỏ"}
        </button>
      </div>
    </article>
  );
}
