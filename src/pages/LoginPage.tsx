import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../services/api";

export default function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const backTo: string = useLocation().state?.from ?? "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [failure, setFailure] = useState("");
  const [sending, setSending] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setFailure("");
    try {
      await signIn(email, password);
      navigate(backTo, { replace: true });
    } catch (err) {
      setFailure(getErrorMessage(err));
      setSending(false);
    }
  };

  return (
    <div className="container auth-card">
      <form className="delivery-form" onSubmit={submit}>
        <h2>Đăng nhập</h2>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Mật khẩu
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        {failure && (
          <p className="error form-alert" role="alert">
            {failure}
          </p>
        )}
        <button className="btn" type="submit" disabled={sending}>
          {sending ? "Đang vào tiệm..." : "Đăng nhập"}
        </button>
        <p className="auth-switch">
          Chưa có tài khoản? <Link to="/register" state={{ from: backTo }}>Đăng ký</Link>
        </p>
      </form>
    </div>
  );
}
