import { Route, Routes } from "react-router";
import "./App.css";
import Layout from "./components/Layout";
import AboutPage from "./pages/AboutPage";
import CartPage from "./pages/CartPage";
import CategoryPage from "./pages/CategoryPage";
import CheckoutPage from "./pages/CheckoutPage";
import FavoritesPage from "./pages/FavoritesPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import RequireAuth from "./components/RequireAuth";
import LoginPage from "./pages/LoginPage";
import MyOrdersPage from "./pages/MyOrdersPage";
import RegisterPage from "./pages/RegisterPage";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage";
import AdminProductsPage from "./pages/admin/AdminProductsPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import ProductDetailPage from "./pages/ProductDetailPage";

// bảng đường dẫn -> trang, gom một chỗ cho dễ thêm bớt
const pages = [
  { path: "products/:id", page: <ProductDetailPage /> },
  { path: "category/:name", page: <CategoryPage /> },
  { path: "cart", page: <CartPage /> },
  { path: "about", page: <AboutPage /> },
  { path: "login", page: <LoginPage /> },
  { path: "register", page: <RegisterPage /> },
];

// cần đăng nhập
const memberPages = [
  { path: "checkout", page: <CheckoutPage /> },
  { path: "orders/:id", page: <OrderSuccessPage /> },
  { path: "my-orders", page: <MyOrdersPage /> },
  { path: "favorites", page: <FavoritesPage /> },
];

// chỉ quản trị viên
const adminPages = [
  { path: "admin/products", page: <AdminProductsPage /> },
  { path: "admin/orders", page: <AdminOrdersPage /> },
];

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        {pages.map(({ path, page }) => (
          <Route key={path} path={path} element={page} />
        ))}
        <Route element={<RequireAuth />}>
          {memberPages.map(({ path, page }) => (
            <Route key={path} path={path} element={page} />
          ))}
        </Route>
        <Route element={<RequireAuth role="admin" />}>
          {adminPages.map(({ path, page }) => (
            <Route key={path} path={path} element={page} />
          ))}
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
