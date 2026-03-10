import React from "react";

function CategoryFilter({ categories, activeCategory, onCategoryChange }) {
  return (
    <div className="category-filter">
      {categories.map((cat) => (
        <button
          key={cat}
          id={`category-btn-${cat.toLowerCase()}`}
          className={`category-filter__btn ${
            activeCategory === cat ? "category-filter__btn--active" : ""
          }`}
          onClick={() => onCategoryChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
