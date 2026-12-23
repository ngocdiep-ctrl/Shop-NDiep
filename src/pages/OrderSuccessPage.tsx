import { Link, useParams } from "react-router";
import OrderTable from "../components/OrderTable";
import { useRemote } from "../hooks/useRemote";
import { describeStatus, fetchOrder } from "../services/orderService";
import { slotLabel } from "../utils/delivery";
import { formatDay } from "../utils/format";

export default function OrderSuccessPage() {
  const { id = "" } = useParams();
  const { data: order, error, loading } = useRemote(id, () => fetchOrder(Number(id)));

  if (loading) return <p className="container status">Đang mở đơn hoa của bạn...</p>;

  if (!order) {
    return (
      <div className="container status">
        <p className="error">{error || "Không có đơn hàng này"}</p>
        <Link to="/" className="crumb-link">
          ← Về trang chủ
        </Link>
      </div>
    );
  }

  const recipient: [string, string][] = [
    ["Người nhận", order.customerName],
    ["Số điện thoại", order.phone],
    ["Địa chỉ", order.address],
    ["Hẹn giao", `${formatDay(order.deliveryDate)}, ${slotLabel(order.deliverySlot)}`],
    ["Trạng thái", describeStatus(order.status)],
  ];
  if (order.cardMessage) recipient.push(["Lời nhắn trên thiệp", order.cardMessage]);

  return (
    <div className="container thanks-page">
      <div className="thanks-head">
        <h2>Đặt hoa thành công!</h2>
        <p>
          Đơn <strong>#{order.id}</strong> đã được ghi nhận, tiệm sẽ gọi xác nhận trước khi giao hoa.
        </p>
      </div>

      <div className="recipient-card">
        {recipient.map(([label, value]) => (
          <p key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </p>
        ))}
      </div>

      <OrderTable order={order} />

      <Link to="/" className="btn thanks-btn">
        ← Tiếp tục mua sắm
      </Link>
    </div>
  );
}
