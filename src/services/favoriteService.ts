import { api } from "./api";
import type { Product } from "../data/products";

export async function fetchFavorites(): Promise<Product[]> {
  const { data } = await api.get<Product[]>("/favorites");
  return data;
}

export async function addFavorite(productId: number): Promise<void> {
  await api.put(`/favorites/${productId}`);
}

export async function removeFavorite(productId: number): Promise<void> {
  await api.delete(`/favorites/${productId}`);
}
