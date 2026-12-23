import { useState } from "react";
import { Link } from "react-router";
import AdminTabs from "../../components/AdminTabs";
import { useRemote } from "../../hooks/useRemote";
import { getErrorMessage } from "../../services/api";
import { describeStatus, fetchAllOrders, ORDER_STATUSES, setOrderStatus } from "../../services/orderService";
import { shopClock, slotLabel } from "../../utils/delivery";
import { formatDay, formatPrice } from "../../utils/format";

export default function AdminOrdersPage() {
  const [filter, setFilter] = useState("");
  const [todayOnly, setTodayOnly] = useState(false); // nút "Giao hôm nay"
  const { today } = shopClock();
  const day = todayOnly ? today : "";
  const [round, setRound] = useState(0); // tăng lên để tải lại danh sách
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const { data: orders, error, loading } = useRemote(`${filter}|${day}|${round}`, () => fetchAllOrders(filter, day));

  const change = async (id: number, status: string) => {
    try {
      await setOrderStatus(id, status);
      setNote({ ok: true, text: `Đã chuyển đơn #${id} sang "${describeStatus(status)}"` });
    } catch (err) {
      setNote({ ok: false, text: getErrorMessage(err) });
    }
    setRound((r) => r + 1);
  };

  return (
    <div className="container">
      <h2 className="page-heading">Quản trị đơn hàng</h2>
      <AdminTabs />
      <div className="filter-bar">
        <label className="filter-line">
          Lọc trạng thái
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">Tất cả</option>
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {describeStatus(s)}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="today-toggle"
          aria-pressed={todayOnly}
          onClick={() => setTodayOnly((on) => !on)}
        >
          Giao hôm nay ({formatDay(today)})
        </button>
      </div>
      {note && (
        <p className={note.ok ? "note-ok form-alert" : "error form-alert"} role={note.ok ? "status" : "alert"}>
          {note.text}
        </p>
      )}
      {error && <p className="status error">{error}</p>}
      {loading && !orders && <p className="status">Đang tải đơn hàng...</p>}
      {orders && !orders.length && <p className="empty">Không có đơn nào khớp bộ lọc.</p>}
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
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>
                    <Link to={`/orders/${o.id}`}>#{o.id}</Link>
                  </td>
                  <td>{new Date(o.createdAt).toLocaleString("vi-VN")}</td>
                  <td className={o.deliveryDate === today ? "due-today" : undefined}>
                    {formatDay(o.deliveryDate)}
                    <small className="slot-line">{slotLabel(o.deliverySlot)}</small>
                  </td>
                  <td className="row-amount">{formatPrice(o.total)}</td>
                  <td>
                    <select
                      aria-label={`Trạng thái đơn #${o.id}`}
                      value={o.status}
                      disabled={o.status === "cancelled"}
                      onChange={(e) => change(o.id, e.target.value)}
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {describeStatus(s)}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
