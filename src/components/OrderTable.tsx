import type { Order } from "../types/api";
import { formatPrice } from "../utils/format";

// Bảng các dòng hoa của một đơn đã đặt
export default function OrderTable({ order }: { order: Order }) {
  return (
    <div className="tbl-scroll">
      <table className="ledger-table">
        <thead>
          <tr>
            <th>Sản phẩm</th>
            <th>Đơn giá</th>
            <th>Số lượng</th>
            <th>Thành tiền</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((line) => (
            <tr key={line.productId}>
              <td>{line.name}</td>
              <td>{formatPrice(line.unitPrice)}</td>
              <td>{line.quantity}</td>
              <td className="row-amount">{formatPrice(line.unitPrice * line.quantity)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={3}>Tổng cộng</td>
            <td className="row-amount">{formatPrice(order.total)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
