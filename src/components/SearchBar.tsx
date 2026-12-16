import type { ReactNode } from "react";
import type { Filters } from "../hooks/useProductFilters";
import type { Category, ProductSort } from "../types/api";

type Props = {
  filters: Filters;
  categories: Category[];
  onChange: (patch: Partial<Filters>) => void;
};

const SORT_CHOICES: [ProductSort, string][] = [
  ["newest", "Mới nhất"],
  ["price_asc", "Giá tăng dần"],
  ["price_desc", "Giá giảm dần"],
];

function Field({ id, label, grow, children }: { id: string; label: string; grow?: boolean; children: ReactNode }) {
  return (
    <div className={grow ? "field-line field-grow" : "field-line"}>
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

export default function SearchBar({ filters, categories, onChange }: Props) {
  return (
    <div className="container filter-rail">
      <Field id="flower-search" label="Tìm kiếm" grow>
        <input
          id="flower-search"
          type="text"
          placeholder="Nhập tên loài hoa (hồng, tulip, lan...)"
          value={filters.keyword}
          onChange={(e) => onChange({ keyword: e.target.value })}
        />
      </Field>

      <Field id="flower-cat" label="Bộ sưu tập">
        <select id="flower-cat" value={filters.categoryId} onChange={(e) => onChange({ categoryId: e.target.value })}>
          <option value="">Tất cả danh mục</option>
          {categories.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </Field>

      <Field id="flower-sort" label="Thứ tự giá">
        <select
          id="flower-sort"
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value as ProductSort })}
        >
          {SORT_CHOICES.map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
      </Field>

      <label className="instock-toggle">
        <input type="checkbox" checked={filters.inStock} onChange={(e) => onChange({ inStock: e.target.checked })} />
        <span>Chỉ hiện sản phẩm còn hàng</span>
      </label>
    </div>
  );
}
