import { useContext } from "react";
import { FavoritesContext } from "../context/favoritesContextObject";

export function useFavorites() {
  const favorites = useContext(FavoritesContext);
  if (favorites === null) throw new Error("useFavorites chỉ dùng được trong <FavoritesProvider>");
  return favorites;
}
