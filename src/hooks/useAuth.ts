import { useContext } from "react";
import { AuthContext } from "../context/authContextObject";

export function useAuth() {
  const auth = useContext(AuthContext);
  if (auth === null) throw new Error("useAuth chỉ dùng được trong <AuthProvider>");
  return auth;
}
