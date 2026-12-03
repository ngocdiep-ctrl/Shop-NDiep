import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { addToCart, calcTotal, countItems, removeFromCart, updateQuantity } from "../utils/cart";
import type { CartItem } from "../utils/cart";
import { CartContext } from "./cartContextObject";

const CART_KEY = "shopmini-cart";

function readSavedCart(): CartItem[] {
  const raw = localStorage.getItem(CART_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readSavedCart);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  return (
    <CartContext
      value={{
        items,
        count: countItems(items),
        total: calcTotal(items),
        addItem: (product, quantity = 1) => setItems((cur) => addToCart(cur, product, quantity)),
        setQuantity: (id, quantity) => setItems((cur) => updateQuantity(cur, id, quantity)),
        removeItem: (id) => setItems((cur) => removeFromCart(cur, id)),
        emptyCart: () => setItems([]),
      }}
    >
      {children}
    </CartContext>
  );
}
