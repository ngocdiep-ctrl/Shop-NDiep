import axios from "axios";

// Một instance axios dùng chung: địa chỉ API đọc từ file .env
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

export const TOKEN_KEY = "shopmini-token";

// Gắn token (nếu có) vào mọi request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Token hết hạn: request có mang token mà bị 401 thì bỏ token và về trang đăng nhập.
// /auth/me lúc mở app do AuthProvider tự xử lý, /auth/login sai mật khẩu chỉ là báo lỗi, nên bỏ qua cả hai.
api.interceptors.response.use(undefined, (err) => {
  const sentToken = !!err.config?.headers?.Authorization;
  if (axios.isAxiosError(err) && err.response?.status === 401 && sentToken && !["/auth/me", "/auth/login"].includes(err.config?.url ?? "")) {
    localStorage.removeItem(TOKEN_KEY);
    if (location.pathname !== "/login") location.assign("/login");
  }
  return Promise.reject(err);
});

// Lấy câu thông báo lỗi dễ hiểu từ lỗi axios
export function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data;
    // Lỗi kiểm tra dữ liệu từ back-end: { message, errors: [{ field, message }] }
    if (data?.errors?.length) return data.errors.map((e: { message: string }) => e.message).join("; ");
    if (data?.message) return data.message;
    if (err.code === "ERR_NETWORK") return "Không kết nối được máy chủ. Back-end đã chạy chưa?";
    return err.message;
  }
  return "Đã có lỗi xảy ra";
}
