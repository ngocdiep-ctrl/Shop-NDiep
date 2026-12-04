import ProductCard from "./ProductCard";
import type { Product } from "../data/products";

type Props = {
  title: string;
  items: Product[];
};

export default function ProductList({ title, items }: Props) {
  return (
    <section className="container">
      <h2 className="block-heading">
        {title} <small>({items.length})</small>
      </h2>
      {items.length === 0 ? (
        <p className="empty">Không tìm thấy mẫu hoa phù hợp.</p>
      ) : (
        <div className="bloom-grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
