import { api } from "./api";
import type { AuthResponse, User } from "../types/auth";

export async function signIn(email: string, password: string): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/auth/login", { email, password });
  return data;
}

export async function signUp(fullName: string, email: string, password: string): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/auth/register", { fullName, email, password });
  return data;
}

export async function fetchProfile(): Promise<User> {
  const { data } = await api.get<User>("/auth/me");
  return data;
}

export async function changePassword(oldPassword: string, newPassword: string): Promise<string> {
  const { data } = await api.put<{ message: string }>("/auth/password", { oldPassword, newPassword });
  return data.message;
}
