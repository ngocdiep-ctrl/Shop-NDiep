import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useAuth } from "../hooks/useAuth";
import { addFavorite, fetchFavorites, removeFavorite } from "../services/favoriteService";
import { FavoritesContext } from "./favoritesContextObject";

const NONE = new Set<number>();

// Chỉ giữ id các mẫu hoa đã thả tim, tải một lần mỗi khi đổi người đăng nhập.
// Kết quả gắn kèm userId (giống useRemote): đăng xuất hoặc đổi tài khoản là tự thành rỗng, không lộ tim của người trước.
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const userId = useAuth().user?.id;
  const [saved, setSaved] = useState<{ userId?: number; ids: Set<number> }>({ ids: NONE });
  const ids = saved.userId === userId ? saved.ids : NONE;

  useEffect(() => {
    if (!userId) return;
    let stale = false;
    // tải lỗi thì tim chỉ hiện rỗng, bấm lại vẫn gọi API bình thường
    fetchFavorites().then(
      (list) => !stale && setSaved({ userId, ids: new Set(list.map((p) => p.id)) }),
      () => {}
    );
    return () => {
      stale = true;
    };
  }, [userId]);

  const toggle = async (productId: number) => {
    const liked = ids.has(productId);
    await (liked ? removeFavorite(productId) : addFavorite(productId));
    setSaved((cur) => {
      const next = new Set(cur.userId === userId ? cur.ids : NONE);
      if (liked) next.delete(productId);
      else next.add(productId);
      return { userId, ids: next };
    });
  };

  return <FavoritesContext value={{ ids, toggle }}>{children}</FavoritesContext>;
}
