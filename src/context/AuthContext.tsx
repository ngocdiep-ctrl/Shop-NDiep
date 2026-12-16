import axios from "axios";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { TOKEN_KEY } from "../services/api";
import { fetchProfile, signIn, signUp } from "../services/authService";
import type { AuthResponse, User } from "../types/auth";
import { AuthContext } from "./authContextObject";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // có token thì phải hỏi /auth/me xong mới biết người dùng là ai
  const [checking, setChecking] = useState(() => localStorage.getItem(TOKEN_KEY) !== null);

  useEffect(() => {
    if (!checking) return;
    fetchProfile()
      .then(setUser)
      .catch((err) => {
        // chỉ khi token bị từ chối (401) mới xóa; mất mạng thì giữ lại để lần sau thử tiếp
        if (axios.isAxiosError(err) && err.response?.status === 401) localStorage.removeItem(TOKEN_KEY);
      })
      .finally(() => setChecking(false));
    // chạy đúng một lần lúc mở app
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const keep = (res: AuthResponse) => {
    localStorage.setItem(TOKEN_KEY, res.token);
    setUser(res.user);
    return res.user;
  };

  const forget = () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  return (
    <AuthContext
      value={{
        user,
        checking,
        signIn: (email, password) => signIn(email, password).then(keep),
        signUp: (fullName, email, password) => signUp(fullName, email, password).then(keep),
        signOut: forget,
      }}
    >
      {children}
    </AuthContext>
  );
}
