import { Link, NavLink } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { useFavorites } from "../hooks/useFavorites";

export default function Header() {
  const { count } = useCart();
  const { user, signOut } = useAuth();
  const { ids } = useFavorites();

  return (
    <header className="header">
      <div className="container masthead-row">
        <nav className="nav">
          <NavLink to="/" end>
            Bộ sưu tập
          </NavLink>
          <NavLink to="/about">Về Atelier</NavLink>
        </nav>

        <Link to="/" className="logo">
          <span className="logo-serif">Shop · NDiep</span>
          <span className="logo-tagline">FLORAL ATELIER</span>
        </Link>

        <div className="masthead-end">
          <div className="account-strip">
            {user ? (
              <>
                <span className="greeting">Chào, {user.fullName}</span>
                <NavLink to="/favorites">Yêu thích ({ids.size})</NavLink>
                <NavLink to="/my-orders">Đơn của tôi</NavLink>
                {user.role === "admin" && <NavLink to="/admin/products">Quản trị</NavLink>}
                <button type="button" className="text-action" onClick={signOut}>
                  Đăng xuất
                </button>
              </>
            ) : (
              <Link to="/login">Đăng nhập</Link>
            )}
          </div>
          <Link to="/cart" className="bag-link">
            <span>TÚI HOA</span>
            <span className="bag-count">({count})</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
