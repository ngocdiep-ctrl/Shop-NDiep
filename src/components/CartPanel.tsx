import type { CartItem } from "../utils/cart";
import { calcTotal } from "../utils/cart";
import { formatPrice } from "../utils/format";

type Props = {
  items: CartItem[];
  onChangeQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
  onClear: () => void;
  onClose: () => void;
};

export default function CartPanel({ items, onChangeQuantity, onRemove, onClear, onClose }: Props) {
  return (
    <aside className="cart-panel">
      <div className="cart-head">
        <h2>Giỏ hoa</h2>
        <button className="icon-btn" onClick={onClose} aria-label="Đóng giỏ hàng">
          ✕
        </button>
      </div>
      {items.length === 0 ? (
        <div className="empty">
          <p>Giỏ hoa đang trống.</p>
          <button type="button" onClick={onClose} className="btn">
            Tiếp tục mua sắm
          </button>
        </div>
      ) : (
        <>
          <ul className="cart-list">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="cart-item">
                <div>
                  <strong>{product.name}</strong>
                  <p>{formatPrice(product.price)}</p>
                </div>
                <div className="qty">
                  <button onClick={() => onChangeQuantity(product.id, quantity - 1)}>−</button>
                  <span>{quantity}</span>
                  {/* không cho đặt quá số bó còn trong tiệm */}
                  <button
                    onClick={() => onChangeQuantity(product.id, quantity + 1)}
                    disabled={quantity >= product.stock}
                  >
                    +
                  </button>
                </div>
                <button className="link-btn" onClick={() => onRemove(product.id)}>
                  Xóa
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="empty-bag-btn" onClick={onClear}>
            Xóa hết
          </button>
        </>
      )}
      <div className="cart-total">
        <span>Tổng cộng</span>
        <strong>{formatPrice(calcTotal(items))}</strong>
      </div>
    </aside>
  );
}
