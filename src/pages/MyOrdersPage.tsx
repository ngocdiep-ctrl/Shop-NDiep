import { Link } from "react-router";
import ChangePasswordForm from "../components/ChangePasswordForm";
import { useRemote } from "../hooks/useRemote";
import { describeStatus, fetchMyOrders } from "../services/orderService";
import { formatPrice } from "../utils/format";

export default function MyOrdersPage() {
  const { data: orders, error, loading } = useRemote("mine", fetchMyOrders);

  return (
    <div className="container">
      <h2 className="page-heading">Đơn hoa của tôi</h2>
      {loading && <p className="status">Đang lật sổ đơn hàng...</p>}
      {error && <p className="status error">{error}</p>}
      {orders && !orders.length && <p className="empty">Bạn chưa đặt bó hoa nào.</p>}
      {!!orders?.length && (
        <div className="tbl-scroll">
          <table className="ledger-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Ngày đặt</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>
                    <Link to={`/orders/${o.id}`}>#{o.id}</Link>
                  </td>
                  <td>{new Date(o.createdAt).toLocaleString("vi-VN")}</td>
                  <td className="row-amount">{formatPrice(o.total)}</td>
                  <td>{describeStatus(o.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <ChangePasswordForm />
    </div>
  );
}
