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
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
