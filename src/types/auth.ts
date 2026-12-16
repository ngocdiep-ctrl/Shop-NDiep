export type Role = "customer" | "admin";

export interface User {
  id: number;
  fullName: string;
  email: string;
  role: Role;
}

export interface AuthResponse {
  user: User;
  token: string;
}
