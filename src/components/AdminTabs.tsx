import { NavLink } from "react-router";

export default function AdminTabs() {
  return (
    <nav className="admin-tabs">
      <NavLink to="/admin/products">Mẫu hoa</NavLink>
      <NavLink to="/admin/orders">Đơn hàng</NavLink>
    </nav>
  );
}
