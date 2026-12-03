import { createContext } from "react";
import type { Product } from "../data/products";
import type { CartItem } from "../utils/cart";

export interface CartContextValue {
  items: CartItem[];
  count: number;
  total: number;
  addItem: (product: Product, quantity?: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
  emptyCart: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);
