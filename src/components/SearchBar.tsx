import type { ReactNode } from "react";
import type { SortOrder } from "../utils/product";

type Props = {
  keyword: string;
  category: string;
  sort: SortOrder | "";
  inStock: boolean;
  categories: string[];
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOrder | "") => void;
  onInStockChange: (checked: boolean) => void;
};

const SORT_CHOICES: [SortOrder | "", string][] = [
  ["", "Mặc định"],
  ["asc", "Giá tăng dần"],
  ["desc", "Giá giảm dần"],
];

function Field({ id, label, grow, children }: { id: string; label: string; grow?: boolean; children: ReactNode }) {
  return (
    <div className={grow ? "field-line field-grow" : "field-line"}>
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

// Ô nhập có kiểm soát: giá trị đến từ trang cha, gõ phím thì báo ngược lên
export default function SearchBar(props: Props) {
  return (
    <div className="container filter-rail">
      <Field id="flower-search" label="Tìm kiếm" grow>
        <input
          id="flower-search"
          type="text"
          placeholder="Nhập tên loài hoa (hồng, tulip, lan...)"
          value={props.keyword}
          onChange={(e) => props.onKeywordChange(e.target.value)}
        />
      </Field>

      <Field id="flower-cat" label="Bộ sưu tập">
        <select id="flower-cat" value={props.category} onChange={(e) => props.onCategoryChange(e.target.value)}>
          <option value="">Tất cả danh mục</option>
          {props.categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </Field>

      <Field id="flower-sort" label="Thứ tự giá">
        <select
          id="flower-sort"
          value={props.sort}
          onChange={(e) => props.onSortChange(e.target.value as SortOrder | "")}
        >
          {SORT_CHOICES.map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
      </Field>

      <label className="instock-toggle">
        <input type="checkbox" checked={props.inStock} onChange={(e) => props.onInStockChange(e.target.checked)} />
        <span>Chỉ hiện sản phẩm còn hàng</span>
      </label>
    </div>
  );
}
