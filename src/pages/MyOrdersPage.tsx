import { useState } from "react";
import { Link, useNavigate } from "react-router";
import ChangePasswordForm from "../components/ChangePasswordForm";
import { useCart } from "../hooks/useCart";
import { useRemote } from "../hooks/useRemote";
import { getErrorMessage } from "../services/api";
import { cancelOrder, describeStatus, fetchMyOrders, fetchOrder } from "../services/orderService";
import { getProductById } from "../services/productService";
import { slotLabel } from "../utils/delivery";
import { formatDay, formatPrice } from "../utils/format";

export default function MyOrdersPage() {
  const navigate = useNavigate();
  const { items, addItem } = useCart();
  const [round, setRound] = useState(0); // tăng lên để tải lại sau khi hủy
  const [working, setWorking] = useState(0); // id đơn đang xử lý, chặn bấm hai lần
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const { data: orders, error, loading } = useRemote(`mine|${round}`, fetchMyOrders);

  const cancel = async (id: number) => {
    if (!window.confirm(`Hủy đơn #${id}? Hoa trong đơn sẽ được trả lại cho tiệm.`)) return;
    setWorking(id);
    try {
      await cancelOrder(id);
      setNote({ ok: true, text: `Đã hủy đơn #${id}.` });
    } catch (err) {
      setNote({ ok: false, text: getErrorMessage(err) });
    }
    setWorking(0);
    setRound((r) => r + 1);
  };

  // Lấy giá và tồn kho hiện tại của từng mẫu, chỉ bỏ vào giỏ phần tiệm còn bán được
  const buyAgain = async (id: number) => {
    setWorking(id);
    setNote(null);
    try {
      const order = await fetchOrder(id);
      const found = await Promise.allSettled(order.items.map((line) => getProductById(line.productId)));
      const skipped: string[] = [];
      let added = 0;
      order.items.forEach((line, i) => {
        const result = found[i];
        if (result.status === "rejected") {
          skipped.push(`${line.name}: ${getErrorMessage(result.reason)}`);
          return;
        }
        const product = result.value;
        const inCart = items.find((c) => c.product.id === product.id)?.quantity ?? 0;
        const qty = Math.min(line.quantity, product.stock - inCart);
        if (qty <= 0) {
          skipped.push(`${line.name}: ${product.stock ? "giỏ đã có hết số tiệm còn" : "đã hết hàng"}`);
          return;
        }
        if (qty < line.quantity) skipped.push(`${line.name}: tiệm chỉ còn đủ thêm ${qty}/${line.quantity}`);
        addItem(product, qty);
        added++;
      });
      if (!added) {
        setNote({ ok: false, text: `Không thêm được mẫu nào từ đơn #${id}. ${skipped.join("; ")}` });
      } else {
        const tail = skipped.length ? ` Chưa thêm đủ: ${skipped.join("; ")}.` : "";
        navigate("/cart", { state: { notice: `Đã thêm ${added} mẫu hoa từ đơn #${id} vào giỏ.${tail}` } });
        return;
      }
    } catch (err) {
      setNote({ ok: false, text: getErrorMessage(err) });
    }
    setWorking(0);
  };

  return (
    <div className="container">
      <h2 className="page-heading">Đơn hoa của tôi</h2>
      {note && (
        <p className={note.ok ? "note-ok form-alert" : "error form-alert"} role={note.ok ? "status" : "alert"}>
          {note.text}
        </p>
      )}
      {loading && !orders && <p className="status">Đang lật sổ đơn hàng...</p>}
      {error && <p className="status error">{error}</p>}
      {orders && !orders.length && <p className="empty">Bạn chưa đặt bó hoa nào.</p>}
      {!!orders?.length && (
        <div className="tbl-scroll">
          <table className="ledger-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Ngày đặt</th>
                <th>Hẹn giao</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
                <th>
                  <span className="sr-only">Thao tác</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>
                    <Link to={`/orders/${o.id}`}>#{o.id}</Link>
                  </td>
                  <td>{new Date(o.createdAt).toLocaleString("vi-VN")}</td>
                  <td>
                    {formatDay(o.deliveryDate)}
                    <small className="slot-line">{slotLabel(o.deliverySlot)}</small>
                  </td>
                  <td className="row-amount">{formatPrice(o.total)}</td>
                  <td>{describeStatus(o.status)}</td>
                  <td>
                    <div className="row-actions">
                      {o.status === "pending" && (
                        <button
                          type="button"
                          className="text-action"
                          disabled={working === o.id}
                          onClick={() => cancel(o.id)}
                        >
                          Hủy đơn
                        </button>
                      )}
                      <button
                        type="button"
                        className="text-action text-action-moss"
                        disabled={working === o.id}
                        onClick={() => buyAgain(o.id)}
                      >
                        Mua lại
                      </button>
                    </div>
                  </td>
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
