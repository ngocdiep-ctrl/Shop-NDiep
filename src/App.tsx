import { Route, Routes } from "react-router";
import "./App.css";
import Layout from "./components/Layout";
import AboutPage from "./pages/AboutPage";
import CartPage from "./pages/CartPage";
import CategoryPage from "./pages/CategoryPage";
import CheckoutPage from "./pages/CheckoutPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import ProductDetailPage from "./pages/ProductDetailPage";

// bảng đường dẫn -> trang, gom một chỗ cho dễ thêm bớt
const pages = [
  { path: "products/:id", page: <ProductDetailPage /> },
  { path: "category/:name", page: <CategoryPage /> },
  { path: "cart", page: <CartPage /> },
  { path: "checkout", page: <CheckoutPage /> },
  { path: "orders/:id", page: <OrderSuccessPage /> },
  { path: "about", page: <AboutPage /> },
];

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        {pages.map(({ path, page }) => (
          <Route key={path} path={path} element={page} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
