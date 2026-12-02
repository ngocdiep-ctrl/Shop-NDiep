import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  const soldOut = product.stock === 0;

  return (
    <div className="product-card">
      <div className="bloom-frame">
        <img src={product.image} alt={product.name} />
        {soldOut && <span className="sold-out-tag">Hết hàng</span>}
      </div>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="product-price">{formatPrice(product.price)}</p>
        <button type="button" className="btn" disabled={soldOut} onClick={() => onAdd(product)}>
          {soldOut ? "Tạm hết hoa" : "Thêm vào giỏ"}
        </button>
      </div>
    </div>
  );
}
