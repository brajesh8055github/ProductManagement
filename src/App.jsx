import { useState, useEffect } from "react";
import { initialProducts } from "./data";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";
import './App.css'


export default function App() {
  const [products, setProducts] = useState(initialProducts);
  const [view, setView] = useState("list");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [editProduct, setEditProduct] = useState(null);
  const [page, setPage] = useState(1);

  const LIMIT = 5;

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const start = (page - 1) * LIMIT;
  const paginated = filtered.slice(start, start + LIMIT);

  const saveProduct = (product) => {
    if (product.id) {
      setProducts(products.map(p => p.id === product.id ? product : p));
    } else {
      setProducts([...products, { ...product, id: Date.now() }]);
    }
    setEditProduct(null);
  };

  return (
    <div className="container">
      <h2>Product Management</h2>

      <SearchBar value={search} onChange={setSearch} />

      <button onClick={() => setView(view === "list" ? "card" : "list")}>
        Switch to {view === "list" ? "Card" : "List"} View
      </button>

      <ProductForm onSave={saveProduct} editProduct={editProduct} />

      <ProductList
        products={paginated}
        view={view}
        onEdit={setEditProduct}
      />

      <Pagination
        total={filtered.length}
        page={page}
        limit={LIMIT}
        setPage={setPage}
      />
    </div>
  );
}
