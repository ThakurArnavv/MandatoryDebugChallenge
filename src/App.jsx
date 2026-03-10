import React, { useState } from "react";
import products from "./data/products";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ProductList from "./components/ProductList";

const categories = ["All", ...new Set(products.map((p) => p.category))];

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <header className="header">
        <h1 className="header__title">Product Explorer</h1>
        <p className="header__subtitle">
          Search and filter products in real time
        </p>
      </header>

      <div className="controls">
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </div>

      <div className="results-bar">
        <p className="results-bar__count">
          Showing <span>{filteredProducts.length}</span> of{" "}
          <span>{products.length}</span> products
        </p>
      </div>

      <ProductList products={filteredProducts} />
    </div>
  );
}

export default App;
