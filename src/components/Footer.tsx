import { Link } from "react-router";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-cols">
        <div>
          <p className="footer-name">Shop · NDiep</p>
          <p>Không gian nghệ thuật hoa tươi & quà tặng tinh tế mỗi ngày.</p>
        </div>
        <div>
          <p className="footer-kicker">ĐIỀU HƯỚNG</p>
          <div className="footer-nav">
            <Link to="/">Bộ sưu tập</Link>
            <Link to="/about">Về Atelier</Link>
            <Link to="/cart">Túi hoa</Link>
          </div>
        </div>
        <div>
          <p className="footer-kicker">LIÊN HỆ ATELIER</p>
          <p>Hotline: 1900 6868 · Email: lienhe@shopndiep.vn</p>
          <p>© {currentYear} Shop-NDiep · Bài tập môn Công nghệ lập trình hiện đại</p>
        </div>
      </div>
    </footer>
  );
}
