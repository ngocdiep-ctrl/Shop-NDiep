import { Link } from "react-router";

export default function AboutPage() {
  return (
    <div className="container status">
      <h2>Giới thiệu Tiệm hoa Shop-NDiep</h2>
      <p>
        Shop-NDiep nhận cắm và giao hoa tươi mỗi ngày: hoa bó, giỏ hoa, hoa
        chậu và hoa nhập khẩu, kèm thiệp viết tay cho từng đơn.
      </p>
      <p>
        Ứng dụng được xây dựng bằng React + TypeScript + React Router + Context
        API trong học phần Công nghệ lập trình hiện đại.
      </p>
      <Link to="/" className="crumb-link">
        ← Trở về bộ sưu tập hoa tươi
      </Link>
    </div>
  );
}
