// Danh mục đã lọc trùng sẵn (getCategories), đánh số 01, 02... cho dễ nhìn
export default function CategoryList({ categories }: { categories: string[] }) {
  return (
    <section className="container atelier-index">
      <h2 className="section-title">Danh mục hoa tươi</h2>
      <div className="index-grid">
        {categories.map((name, i) => (
          <span key={name} className="index-cell">
            <span className="cell-num">{`0${i + 1}`.slice(-2)}</span>
            <span className="cell-name">{name}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
