import { createContext } from "react";
import type { User } from "../types/auth";

export interface AuthContextValue {
  user: User | null;
  checking: boolean;
  signIn: (email: string, password: string) => Promise<User>;
  signUp: (fullName: string, email: string, password: string) => Promise<User>;
  signOut: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
