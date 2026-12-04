import { Link, NavLink } from "react-router";
import { useCart } from "../hooks/useCart";

export default function Header() {
  const { count } = useCart();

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
          <Link to="/cart" className="bag-link">
            <span>TÚI HOA</span>
            <span className="bag-count">({count})</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
