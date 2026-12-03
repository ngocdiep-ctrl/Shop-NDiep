import { useContext } from "react";
import { CartContext } from "../context/cartContextObject";

export function useCart() {
  const cart = useContext(CartContext);
  if (cart === null) throw new Error("useCart chỉ dùng được trong <CartProvider>");
  return cart;
}
