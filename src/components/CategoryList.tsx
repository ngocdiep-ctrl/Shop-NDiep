import { Link } from "react-router";
import type { Category } from "../types/api";

export default function CategoryList({ categories }: { categories: Category[] }) {
  if (!categories.length) return null;

  return (
    <section className="container atelier-index">
      <div className="rule-title">
        <span>DANH MỤC TUYỂN CHỌN</span>
      </div>
      <div className="index-grid">
        {categories.map(({ id, name }, i) => (
          <Link key={id} to={"/category/" + encodeURIComponent(name)} className="index-cell">
            <span className="cell-num">{`0${i + 1}`.slice(-2)}</span>
            <span className="cell-name">{name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
