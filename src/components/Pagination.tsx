type Props = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

export default function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages < 2) return null;
  const first = page === 1;
  const last = page === totalPages;

  return (
    <nav className="container pager" aria-label="Phân trang">
      <button type="button" disabled={first} onClick={() => onChange(page - 1)}>
        ← Trước
      </button>
      <span>
        Trang {page}/{totalPages}
      </span>
      <button type="button" disabled={last} onClick={() => onChange(page + 1)}>
        Sau →
      </button>
    </nav>
  );
}
