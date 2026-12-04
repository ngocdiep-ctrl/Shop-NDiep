import { Link } from "react-router";

export default function Banner() {
  return (
    <section className="container hero-wrap">
      <div className="hero-spread">
        <div className="arch-photo">
          <img
            src="/images/lan-ho-diep.jpg"
            alt="Nghệ thuật hoa tươi Shop-NDiep"
          />
          <span className="arch-caption">No. 01 — Botanical Collection</span>
        </div>

        <div className="hero-text">
          <p className="kicker-italic">Seasonal Floral Edit · 2026</p>
          <h1>Nghệ thuật cắm hoa thanh nhã từ thiên nhiên</h1>
          <p className="hero-blurb">
            Mỗi bó hoa tại <strong>Shop-NDiep</strong> được tuyển chọn từ những
            cành hồng sớm mai, cẩm tú cầu xanh sương và lan hồ điệp tinh khôi —
            gói trọn cảm xúc chân thành gửi đến người trân quý.
          </p>

          <div className="hero-cta-row">
            <a href="#products" className="btn hero-btn">
              Mua ngay
            </a>
            <Link to="/about" className="text-link">
              Triết lý thiết kế hoa →
            </Link>
          </div>
        </div>
      </div>

      <div className="promise-strip">
        <span>✦ Hoa cắt cành tuyển chọn mỗi sáng</span>
        <span>✦ Tặng thiệp viết tay thư pháp</span>
        <span>✦ Giao hoa tận tay trong 120 phút</span>
      </div>
    </section>
  );
}
