import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { getErrorMessage } from "../services/api";
import { placeOrder } from "../services/orderService";
import { addDays, CARD_MAX, DELIVERY_SLOTS, MAX_DAYS_AHEAD, shopClock } from "../utils/delivery";
import { formatDay, formatPrice } from "../utils/format";

type FieldName = "customerName" | "phone" | "address";
type Values = Record<FieldName, string>;
type Problems = Partial<Record<FieldName | "deliveryDate" | "deliverySlot", string>>;

// Mỗi ô nhập: nhãn hiển thị, kiểu ô, và hàm trả về câu báo lỗi ("" nếu hợp lệ)
const FIELDS: {
  name: FieldName;
  label: string;
  type?: string;
  multiline?: boolean;
  problem: (v: string) => string;
}[] = [
  {
    name: "customerName",
    label: "Họ tên",
    problem: (v) => (v.trim().length >= 2 ? "" : "Cho tiệm biết tên người nhận nhé"),
  },
  {
    name: "phone",
    label: "Số điện thoại",
    type: "tel",
    problem: (v) => (/^0\d{9}$/.test(v.trim()) ? "" : "Số điện thoại phải đủ 10 chữ số và bắt đầu bằng 0"),
  },
  {
    name: "address",
    label: "Địa chỉ",
    multiline: true,
    problem: (v) => (v.trim().length >= 5 ? "" : "Địa chỉ giao hoa còn thiếu"),
  },
];

const EMPTY_VALUES: Values = { customerName: "", phone: "", address: "" };

export default function CheckoutPage() {
  const { items, total, emptyCart } = useCart();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [values, setValues] = useState<Values>({ ...EMPTY_VALUES, customerName: user?.fullName ?? "" });
  const [problems, setProblems] = useState<Problems>({});
  const { today, hour } = shopClock();
  const lastSlot = DELIVERY_SLOTS[DELIVERY_SLOTS.length - 1];
  // quá giờ bắt đầu khung tối thì hôm nay hết khung nhận, ngày sớm nhất là mai
  const firstDay = hour >= lastSlot.start ? addDays(today, 1) : today;
  const lastDay = addDays(today, MAX_DAYS_AHEAD);
  const [deliveryDate, setDeliveryDate] = useState(firstDay);
  const [deliverySlot, setDeliverySlot] = useState("");
  const [cardMessage, setCardMessage] = useState("");
  const slotStarted = (start: number, day = deliveryDate) => day === today && hour >= start;
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState("");

  if (!items.length) {
    return (
      <div className="container status">
        <p>Chưa có bó hoa nào trong giỏ.</p>
        <Link to="/" className="crumb-link">
          ← Quay lại chọn hoa
        </Link>
      </div>
    );
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    // client báo lỗi sớm, server vẫn kiểm tra lại
    const found: Problems = {};
    for (const f of FIELDS) {
      const msg = f.problem(values[f.name]);
      if (msg) found[f.name] = msg;
    }
    if (!deliveryDate || deliveryDate < firstDay || deliveryDate > lastDay) {
      found.deliveryDate = `Tiệm nhận hẹn giao từ ${formatDay(firstDay)} đến ${formatDay(lastDay)}`;
    }
    const slot = DELIVERY_SLOTS.find((s) => s.value === deliverySlot);
    if (!slot) found.deliverySlot = "Chọn khung giờ nhận hoa";
    else if (slotStarted(slot.start)) found.deliverySlot = "Khung giờ này hôm nay đã bắt đầu";
    setProblems(found);
    if (Object.keys(found).length) return;

    setSending(true);
    setFailure("");
    try {
      const order = await placeOrder({
        ...values,
        deliveryDate,
        deliverySlot,
        cardMessage,
        items: items.map(({ product, quantity }) => ({ productId: product.id, quantity })),
      });
      emptyCart();
      navigate(`/orders/${order.id}`, { replace: true });
    } catch (err) {
      setFailure(getErrorMessage(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="container delivery-layout">
      <form className="delivery-form" onSubmit={submit} noValidate>
        <h2>Thông tin giao hoa</h2>
        {FIELDS.map((f) => {
          const shared = {
            value: values[f.name],
            "aria-invalid": !!problems[f.name],
            onChange: (e: { target: { value: string } }) => setValues({ ...values, [f.name]: e.target.value }),
          };
          return (
            <label key={f.name}>
              {f.label}
              {f.multiline ? <textarea rows={3} {...shared} /> : <input type={f.type} {...shared} />}
              {problems[f.name] && <small className="error">{problems[f.name]}</small>}
            </label>
          );
        })}

        <h3 className="form-subhead">Hẹn ngày giao và thiệp</h3>
        <div className="delivery-when">
          <label>
            Ngày giao
            <input
              type="date"
              min={firstDay}
              max={lastDay}
              value={deliveryDate}
              aria-invalid={!!problems.deliveryDate}
              onChange={(e) => {
                const day = e.target.value;
                setDeliveryDate(day);
                // đổi sang hôm nay mà khung đang chọn đã bắt đầu thì bỏ chọn
                const slot = DELIVERY_SLOTS.find((s) => s.value === deliverySlot);
                if (slot && slotStarted(slot.start, day)) setDeliverySlot("");
              }}
            />
            {problems.deliveryDate && <small className="error">{problems.deliveryDate}</small>}
          </label>
          <label>
            Khung giờ
            <select
              value={deliverySlot}
              aria-invalid={!!problems.deliverySlot}
              onChange={(e) => {
                setDeliverySlot(e.target.value);
                setProblems({ ...problems, deliverySlot: "" });
              }}
            >
              <option value="" disabled>
                Chọn khung giờ
              </option>
              {DELIVERY_SLOTS.map((s) => (
                <option key={s.value} value={s.value} disabled={slotStarted(s.start)}>
                  {slotStarted(s.start) ? `${s.label} (đã qua)` : s.label}
                </option>
              ))}
            </select>
            {problems.deliverySlot && <small className="error">{problems.deliverySlot}</small>}
          </label>
        </div>
        <label>
          Lời nhắn trên thiệp (không bắt buộc)
          <textarea
            rows={3}
            maxLength={CARD_MAX}
            value={cardMessage}
            aria-describedby="card-count"
            placeholder="Ví dụ: Chúc mẹ luôn khỏe và vui nhé!"
            onChange={(e) => setCardMessage(e.target.value)}
          />
          <small id="card-count" className="char-count">
            {cardMessage.length}/{CARD_MAX} ký tự
          </small>
        </label>

        {failure && (
          <p className="error form-alert" role="alert">
            {failure}
          </p>
        )}
        <button className="btn" type="submit" disabled={sending}>
          {sending ? "Đang chuyển đơn..." : `Đặt hàng · ${formatPrice(total)}`}
        </button>
      </form>

      <aside className="recap-card">
        <h3>Đơn hàng ({items.length} sản phẩm)</h3>
        {items.map(({ product, quantity }) => (
          <p key={product.id}>
            {product.name} × {quantity}
            <span>{formatPrice(product.price * quantity)}</span>
          </p>
        ))}
        <p className="recap-total">
          Tổng cộng <strong>{formatPrice(total)}</strong>
        </p>
        <Link to="/cart" className="crumb-link">
          ← Sửa giỏ hàng
        </Link>
      </aside>
    </div>
  );
}
