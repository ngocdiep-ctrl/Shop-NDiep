import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { getErrorMessage } from "../services/api";
import { placeOrder } from "../services/orderService";
import { formatPrice } from "../utils/format";

type FieldName = "customerName" | "phone" | "address";
type Values = Record<FieldName, string>;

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
  const [problems, setProblems] = useState<Partial<Values>>({});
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
    const found: Partial<Values> = {};
    for (const f of FIELDS) {
      const msg = f.problem(values[f.name]);
      if (msg) found[f.name] = msg;
    }
    setProblems(found);
    if (Object.keys(found).length) return;

    setSending(true);
    setFailure("");
    try {
      const order = await placeOrder({
        ...values,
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
