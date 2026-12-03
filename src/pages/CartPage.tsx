import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  const { items, total, setQuantity, removeItem, emptyCart } = useCart();

  if (!items.length) {
    return (
      <div className="container status">
        <h2>Giỏ hoa đang trống.</h2>
        <Link to="/" className="crumb-link">
          ← Tiếp tục chọn hoa
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="section-title">Giỏ hoa của bạn</h2>
      <table className="cart-table">
        <thead>
          <tr>
            <th>Mẫu hoa</th>
            <th>Đơn giá</th>
            <th>Số lượng</th>
            <th>Thành tiền</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map(({ product, quantity }) => (
            <tr key={product.id}>
              <td>
                <Link to={`/products/${product.id}`}>{product.name}</Link>
              </td>
              <td>{formatPrice(product.price)}</td>
              <td>
                <div className="qty">
                  <button type="button" onClick={() => setQuantity(product.id, quantity - 1)}>
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    disabled={quantity >= product.stock}
                    onClick={() => setQuantity(product.id, quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </td>
              <td>{formatPrice(product.price * quantity)}</td>
              <td>
                <button type="button" className="link-btn" onClick={() => removeItem(product.id)}>
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cart-summary">
        <span>
          Tổng cộng: <strong>{formatPrice(total)}</strong>
        </span>
        <button type="button" className="empty-bag-btn" onClick={emptyCart}>
          Xóa hết
        </button>
        <button type="button" className="btn" disabled>
          Đặt hàng (buổi 7)
        </button>
      </div>
    </div>
  );
}
