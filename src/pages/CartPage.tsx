import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  const { items, total, setQuantity, removeItem, emptyCart } = useCart();

  if (!items.length) {
    return (
      <div className="container status">
        <h2>Giỏ hoa đang trống.</h2>
        <p>Mời bạn dạo quanh Atelier để chọn một bó hoa tươi dành tặng người thương.</p>
        <Link to="/" className="crumb-link">
          ← Tiếp tục chọn hoa
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="block-heading">Giỏ hoa của bạn</h2>

      <div className="bag-layout">
        <div className="tbl-scroll">
          <table className="ledger-table">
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
                    <Link to={`/products/${product.id}`} className="row-product">
                      <img src={product.image} alt={product.name} />
                      <span className="row-name">{product.name}</span>
                    </Link>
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
                  <td className="row-amount">{formatPrice(product.price * quantity)}</td>
                  <td>
                    <button type="button" className="text-action" onClick={() => removeItem(product.id)}>
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="tally-card">
          <p className="tally-kicker">TÓM TẮT ĐƠN HOA</p>
          <div className="tally-row">
            <span>Tạm tính</span>
            <span>{formatPrice(total)}</span>
          </div>
          <div className="tally-row">
            <span>Thiệp chúc mừng viết tay</span>
            <span>Miễn phí</span>
          </div>
          <div className="tally-grand">
            <span>Tổng cộng</span>
            <strong>{formatPrice(total)}</strong>
          </div>

          <div className="tally-actions">
            <button type="button" className="btn" disabled>
              Đặt hàng (buổi 7)
            </button>
            <button type="button" className="empty-bag-btn" onClick={emptyCart}>
              Xóa hết
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
