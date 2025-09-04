import React from 'react';

const ProductCart = ({ title, price, inStock }) => {
  return (
    <div>
      <h1>Question 6: Product Cart Component</h1>
      <h2>{title}</h2>
      <p>${price}</p>
      <p style={{ color: inStock ? "green" : "red" }}>
        {inStock ? "✅ In Stock" : "❌ Out of Stock"}
      </p>
    </div>
  );
}

export default ProductCart;
