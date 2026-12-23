import { Link } from "react-router";
import ProductCard from "../components/ProductCard";
import { useFavorites } from "../hooks/useFavorites";
import { useRemote } from "../hooks/useRemote";
import { fetchFavorites } from "../services/favoriteService";

export default function FavoritesPage() {
  const { ids } = useFavorites();
  const { data, error, loading } = useRemote("favorites", fetchFavorites);
  // bỏ tim ngay trên trang này thì mẫu hoa biến mất luôn, không cần tải lại
  const flowers = data?.filter((p) => ids.has(p.id)) ?? [];

  return (
    <div className="container">
      <h2 className="block-heading">
        Hoa yêu thích <small>({flowers.length})</small>
      </h2>
      {loading && <p className="status">Đang gom những mẫu hoa bạn đã thả tim...</p>}
      {error && <p className="status error">{error}</p>}
      {data && !flowers.length && (
        <div className="empty">
          <p>Bạn chưa thả tim mẫu hoa nào.</p>
          <p>Bấm vào trái tim trên ảnh hoa để lưu lại, lần sau mở trang này là đặt được ngay.</p>
          <Link to="/" className="crumb-link">
            ← Dạo bộ sưu tập
          </Link>
        </div>
      )}
      {!!flowers.length && (
        <div className="bloom-grid favorites-grid">
          {flowers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
