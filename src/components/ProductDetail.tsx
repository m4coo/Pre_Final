import React from "react";
import { useParams, Link } from "react-router-dom";
import type{ Product } from "../types";

type Props = {
  products: Product[];
  onAdd: (id: string) => void;
  onLess: (id: string) => void;
  onAddToCart: (p: Product) => void;
};

const ProductDetail: React.FC<Props> = ({ products, onAdd, onLess, onAddToCart }) => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);

  if (!product)
    return (
      <div style={{ padding: "20px" }}>
        <h2>Product not found</h2>
        <Link to="/">Go back</Link>
      </div>
    );

  const outOfStock = product.stock <= 0;

  return (
    <div className="detail">
      <img src={product.image} alt={product.name} />
      <div className="info">
        <h2>{product.name}</h2>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Description:</strong> {product.description}</p>
        <p><strong>Rating:</strong> ⭐ {product.rating}</p>
        <p><strong>Price:</strong> ₱{product.price.toFixed(2)}</p>
        <p><strong>Stock:</strong> {product.stock}</p>

        <div className="qty-controls">
          <button onClick={() => onLess(product.id)}>-</button>
          <span>{product.quantity}</span>
          <button onClick={() => onAdd(product.id)}>+</button>
        </div>

        <button disabled={outOfStock} onClick={() => onAddToCart(product)}>
          {outOfStock ? "Out of Stock" : "Add to Cart"}
        </button>
        <br />
        <Link to="/" className="back">← Back to Products</Link>
      </div>
    </div>
  );
};

export default ProductDetail;
