import Header from "./components/Header";
import Banner from "./components/Banner";
import CategoryList from "./components/CategoryList";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import { products } from "./data/products";
import { filterProducts, getCategories } from "./utils/product";
import "./App.css";

// Dữ liệu cố định nên tính một lần ngoài component
const categories = getCategories(products);
const giftUnder400k = filterProducts(products, { maxPrice: 400000, sort: "asc" });
const bouquets = filterProducts(products, { category: "Hoa bó" });
// BTVN Lab 2: còn 1-5 bó thì báo khách đặt sớm
const lowStock = products.filter(({ stock }) => stock >= 1 && stock <= 5);

function App() {
  return (
    <>
      <Header />
      <main>
        <Banner />
        <CategoryList categories={categories} />
        <div id="products">
          <ProductList title="Mẫu hoa tươi nổi bật" items={products} />
          <ProductList title="Hoa tặng dưới 400.000 đ" items={giftUnder400k} />
          <ProductList title="Hoa bó trao tay" items={bouquets} />
          <ProductList title="Sản phẩm sắp hết hàng" items={lowStock} />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
