import React from "react";

function ProductCard({ product }) {
  return (
    <div className="product-card" id={`product-${product.id}`}>
      <div className="product-card__header">
        <h2 className="product-card__name">{product.name}</h2>
        <span className="product-card__category">{product.category}</span>
      </div>
      <p className="product-card__price">
        <span className="product-card__price-symbol">₹</span>
        {product.price.toLocaleString("en-IN")}
      </p>
    </div>
  );
}

export default ProductCard;
