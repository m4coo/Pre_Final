import React, { useState, useMemo } from "react";
import type{ Product } from "../types";
import { Link } from "react-router-dom";

type Props = {
  products: Product[];
  onAdd: (id: string) => void;
  onLess: (id: string) => void;
  onAddToCart: (p: Product) => void;
};

const ProductList: React.FC<Props> = ({ products, onAdd, onLess, onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ["All", ...unique];
  }, [products]);

  const visibleProducts = useMemo(() => {
    if (selectedCategory === "All") return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <section>
      <div className="filter-bar">
        <label>
          <strong>Filter by Category: </strong>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid">
        {visibleProducts.map((p) => {
          const outOfStock = p.stock <= 0;
          return (
            <div key={p.id} className={`card ${outOfStock ? "disabled" : ""}`}>
              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
              <p>{p.category}</p>
              <p>₱{p.price.toFixed(2)}</p>
              <p>Stock: {p.stock}</p>

              <div className="qty-controls">
                <button onClick={() => onLess(p.id)}>-</button>
                <span>{p.quantity}</span>
                <button onClick={() => onAdd(p.id)}>+</button>
              </div>

              <div className="actions">
                <button
                  disabled={outOfStock}
                  onClick={() => onAddToCart(p)}
                >
                  {outOfStock ? "Out of Stock" : "Add to Cart"}
                </button>
                {/* 👇 View Product button */}
                <Link to={`/product/${p.id}`} className="view-btn">
                  View
                </Link>
              </div>
            </div>
          );
        })}
        {visibleProducts.length === 0 && (
          <p className="empty">No products in this category.</p>
        )}
      </div>
    </section>
  );
};

export default ProductList;
