// update for PR
import { useState } from "react";
import SearchBar from "./components/SearchBar";
import FoodList from "./components/FoodList";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (query) => {
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const res = await fetch(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(
          query
        )}&json=true`
      );

      const data = await res.json();

      const filtered = data.products.filter(
  (item) =>
    item.product_name &&
    item.product_name.trim() !== ""
).slice(0, 20);
      setProducts(filtered);
    } catch (error) {
      console.error("Error fetching data:", error);
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Food Nutrition App</h1>

      <SearchBar onSearch={handleSearch} />

      {/* Initial State */}
      {!searched && <p>Start searching for food...</p>}

      {/* Loading */}
      {loading && <p>Loading...</p>}

      {/* No Results */}
      {!loading && searched && products.length === 0 && (
        <p>No results found</p>
      )}

      {/* Results */}
      {!loading && products.length > 0 && (
        <FoodList products={products} />
      )}
    </div>
  );
}

export default App;