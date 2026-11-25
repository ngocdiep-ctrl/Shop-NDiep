// Khối ưu đãi đầu trang; nút "Mua ngay" là link neo cuộn xuống khu #products
export default function Banner() {
  return (
    <section className="container hero-wrap">
      <div className="hero-spread">
        <div className="hero-text">
          <p className="kicker-italic">Ưu đãi tháng này · giảm 20% mọi bó hoa</p>
          <h1>Trao gửi yêu thương cùng hoa tươi Shop-NDiep</h1>
          <p className="hero-blurb">
            Hồng nhung, hướng dương, cẩm tú cầu và lan hồ điệp được cắt cành
            mỗi sáng. Kèm thiệp viết tay miễn phí, giao nội thành trong 2 giờ.
          </p>
          <a href="#products" className="btn hero-btn">
            Mua ngay
          </a>
        </div>
      </div>

      <div className="promise-strip">
        <span>✦ Hoa cắt cành tuyển chọn mỗi sáng</span>
        <span>✦ Tặng thiệp viết tay</span>
        <span>✦ Giao hoa nội thành trong 120 phút</span>
      </div>
    </section>
  );
}
