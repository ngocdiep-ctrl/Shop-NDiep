import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import type { Product } from "../data/products";
import { useAuth } from "../hooks/useAuth";
import { useFavorites } from "../hooks/useFavorites";
import { getErrorMessage } from "../services/api";

// Nút thả tim. Khách chưa đăng nhập bấm vào thì sang /login, đăng nhập xong quay lại đúng trang này.
export default function FavoriteButton({ product, withText = false }: { product: Product; withText?: boolean }) {
  const { user } = useAuth();
  const { ids, toggle } = useFavorites();
  const navigate = useNavigate();
  const location = useLocation();
  const [busy, setBusy] = useState(false);
  const liked = ids.has(product.id);

  const click = async () => {
    if (!user) {
      navigate("/login", { state: { from: location.pathname + location.search } });
      return;
    }
    setBusy(true);
    try {
      await toggle(product.id);
    } catch (err) {
      window.alert(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      className={withText ? "heart-toggle heart-wide" : "heart-toggle"}
      aria-pressed={liked}
      aria-label={withText ? undefined : `Yêu thích ${product.name}`}
      title={liked ? "Bỏ khỏi hoa yêu thích" : "Thêm vào hoa yêu thích"}
      disabled={busy}
      onClick={click}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1 7.8 7.7 7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
      {withText && <span>Yêu thích</span>}
    </button>
  );
}
