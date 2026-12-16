import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../hooks/useAuth";
import type { Role } from "../types/auth";

// Route bọc: chưa đăng nhập thì sang /login (nhớ trang đang vào), sai vai trò thì báo không có quyền
export default function RequireAuth({ role }: { role?: Role }) {
  const { user, checking } = useAuth();
  const location = useLocation();

  if (checking) return <p className="container status">Đang kiểm tra phiên đăng nhập...</p>;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (role && user.role !== role) {
    return <p className="container status error">Bạn không có quyền xem trang này.</p>;
  }
  return <Outlet />;
}
