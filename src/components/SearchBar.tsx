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

// Ô nhập có kiểm soát: giá trị đến từ App, gõ phím thì báo ngược lên App
export default function SearchBar(props: Props) {
  return (
    <div className="container search-bar">
      <input
        type="search"
        placeholder="Tìm hoa theo tên: hồng, tulip, lan..."
        value={props.keyword}
        onChange={(e) => props.onKeywordChange(e.target.value)}
      />
      <select value={props.category} onChange={(e) => props.onCategoryChange(e.target.value)}>
        <option value="">Tất cả danh mục</option>
        {props.categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select value={props.sort} onChange={(e) => props.onSortChange(e.target.value as SortOrder | "")}>
        <option value="">Sắp xếp mặc định</option>
        <option value="asc">Giá tăng dần</option>
        <option value="desc">Giá giảm dần</option>
      </select>
      {/* checkbox dùng checked chứ không dùng value */}
      <label className="instock-toggle">
        <input type="checkbox" checked={props.inStock} onChange={(e) => props.onInStockChange(e.target.checked)} />
        <span>Chỉ hiện sản phẩm còn hàng</span>
      </label>
    </div>
  );
}
