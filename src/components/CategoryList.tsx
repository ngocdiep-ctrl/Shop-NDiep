import type { Product } from "../data/products";

// Gom tên danh mục không trùng từ mảng hoa, đánh số 01, 02... cho dễ nhìn
export default function CategoryList({ products }: { products: Product[] }) {
  const names = [...new Set(products.map((p) => p.category))];

  return (
    <section className="container atelier-index">
      <h2 className="section-title">Danh mục hoa tươi</h2>
      <div className="index-grid">
        {names.map((name, i) => (
          <span key={name} className="index-cell">
            <span className="cell-num">{`0${i + 1}`.slice(-2)}</span>
            <span className="cell-name">{name}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
