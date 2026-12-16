import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../services/api";

const FIELDS = [
  { name: "fullName", label: "Họ tên", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "password", label: "Mật khẩu", type: "password" },
  { name: "again", label: "Nhập lại mật khẩu", type: "password" },
] as const;

export default function RegisterPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const backTo: string = useLocation().state?.from ?? "/";
  const [form, setForm] = useState({ fullName: "", email: "", password: "", again: "" });
  const [failure, setFailure] = useState("");
  const [sending, setSending] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (form.password !== form.again) {
      setFailure("Hai mật khẩu không khớp nhau");
      return;
    }
    setSending(true);
    setFailure("");
    try {
      await signUp(form.fullName, form.email, form.password);
      navigate(backTo, { replace: true });
    } catch (err) {
      setFailure(getErrorMessage(err));
      setSending(false);
    }
  };

  return (
    <div className="container auth-card">
      <form className="delivery-form" onSubmit={submit}>
        <h2>Tạo tài khoản</h2>
        {FIELDS.map((f) => (
          <label key={f.name}>
            {f.label}
            <input
              type={f.type}
              value={form[f.name]}
              onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
              required
            />
          </label>
        ))}
        {failure && (
          <p className="error form-alert" role="alert">
            {failure}
          </p>
        )}
        <button className="btn" type="submit" disabled={sending}>
          {sending ? "Đang tạo..." : "Tạo tài khoản"}
        </button>
        <p className="auth-switch">
          Đã có tài khoản? <Link to="/login" state={{ from: backTo }}>Đăng nhập</Link>
        </p>
      </form>
    </div>
  );
}
