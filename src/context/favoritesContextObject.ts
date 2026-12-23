import { createContext } from "react";

export interface FavoritesContextValue {
  ids: Set<number>;
  toggle: (productId: number) => Promise<void>;
}

export const FavoritesContext = createContext<FavoritesContextValue | null>(null);
