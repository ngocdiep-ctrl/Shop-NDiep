import { Link } from "react-router";

export default function CategoryList({ categories }: { categories: string[] }) {
  return (
    <section className="container atelier-index">
      <div className="rule-title">
        <span>DANH MỤC TUYỂN CHỌN</span>
      </div>
      <div className="index-grid">
        {categories.map((name, i) => (
          <Link key={name} to={"/category/" + encodeURIComponent(name)} className="index-cell">
            <span className="cell-num">{`0${i + 1}`.slice(-2)}</span>
            <span className="cell-name">{name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
