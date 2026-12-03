import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="container status">
      <h2>404 – Không tìm thấy trang</h2>
      <p>Trang bạn đang tìm không tồn tại hoặc đường dẫn đã thay đổi.</p>
      <Link to="/" className="crumb-link">
        ← Về trang chủ tiệm hoa
      </Link>
    </div>
  );
}
