import { useState } from "react";
import Header from "./components/Header";
import Banner from "./components/Banner";
import CategoryList from "./components/CategoryList";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import CartPanel from "./components/CartPanel";
import Footer from "./components/Footer";
import { products } from "./data/products";
import type { Product } from "./data/products";
import { filterProducts, getCategories } from "./utils/product";
import type { SortOrder } from "./utils/product";
import { addToCart, countItems, removeFromCart, updateQuantity } from "./utils/cart";
import type { CartItem } from "./utils/cart";
import "./App.css";

const categories = getCategories(products);
// BTVN Lab 2: luôn lấy từ toàn bộ danh sách, không phụ thuộc ô tìm kiếm
const lowStock = products.filter(({ stock }) => stock >= 1 && stock <= 5);

function App() {
  // State: dữ liệu thay đổi theo thao tác của người dùng
  const [cart, setCart] = useState<CartItem[]>([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [inStock, setInStock] = useState(false);
  const [showCart, setShowCart] = useState(false);

  // Giá trị suy ra từ state: tính lại mỗi lần render, không cần state riêng
  const visibleProducts = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
    inStockOnly: inStock,
  });

  // Hàm xử lý sự kiện: luôn tạo mảng mới, không sửa trực tiếp state cũ
  const handleAdd = (product: Product) => {
    setCart((prev) => addToCart(prev, product));
    setShowCart(true);
  };
  const handleChangeQuantity = (productId: number, quantity: number) => {
    setCart((prev) => updateQuantity(prev, productId, quantity));
  };
  const handleRemove = (productId: number) => {
    setCart((prev) => removeFromCart(prev, productId));
  };

  return (
    <>
      <Header cartCount={countItems(cart)} onCartClick={() => setShowCart(!showCart)} />
      <main>
        <Banner />
        <CategoryList categories={categories} />
        <div id="products">
          <SearchBar
            keyword={keyword}
            category={category}
            sort={sort}
            inStock={inStock}
            categories={categories}
            onKeywordChange={setKeyword}
            onCategoryChange={setCategory}
            onSortChange={setSort}
            onInStockChange={setInStock}
          />
          <ProductList title="Mẫu hoa tươi" items={visibleProducts} onAdd={handleAdd} />
        </div>
        <ProductList title="Sản phẩm sắp hết hàng" items={lowStock} onAdd={handleAdd} />
      </main>
      {showCart && (
        <CartPanel
          items={cart}
          onChangeQuantity={handleChangeQuantity}
          onRemove={handleRemove}
          onClear={() => setCart([])}
          onClose={() => setShowCart(false)}
        />
      )}
      <Footer />
    </>
  );
}

export default App;
