import { Link } from "react-router";

export default function AboutPage() {
  return (
    <div className="container about-wrap">
      <div className="about-spread">
        <div className="about-pic">
          <img src="/images/hoa-tulip-hong.jpg" alt="Shop-NDiep Atelier" />
        </div>
        <div className="about-text">
          <p className="kicker-italic">The Story of Slow Floristry</p>
          <h2>Giới thiệu Tiệm hoa Shop-NDiep</h2>
          <p>
            <strong>Shop-NDiep</strong> là không gian thiết kế hoa tươi theo
            phong cách tối giản đương đại (Editorial Floristry). Chúng tôi tin
            rằng vẻ đẹp tự nhiên của từng cành hồng, đóa hướng dương hay nhành
            lan hồ điệp tự thân đã là một lời nhắn gửi đầy thi vị.
          </p>
          <p>
            Ứng dụng thương mại điện tử này được xây dựng bằng{" "}
            <strong>React + TypeScript + React Router + Context API</strong>{" "}
            trong khuôn khổ học phần <em>Công nghệ lập trình hiện đại</em>.
          </p>
          <Link to="/" className="crumb-link">
            ← Trở về bộ sưu tập hoa tươi
          </Link>
        </div>
      </div>
    </div>
  );
}
