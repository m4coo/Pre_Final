import React, { useState, useMemo } from "react";
import { Routes, Route } from "react-router-dom";
import type{ Product, CartItem } from "./types";
import { defaultProducts } from "./data/defaultProducts";
import Navbar from "./components/NavBar";
import ProductList from "./components/ProductList";
import AddProductForm from "./components/AddProductForm";
import CartView from "./components/CartView";
import ProductDetail from "./components/ProductDetail";

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(defaultProducts);
  const [cart, setCart] = useState<CartItem[]>([]);

  const addProduct = (p: Product) => setProducts((prev) => [p, ...prev]);

  const increaseQty = (id: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id && p.quantity < p.stock
          ? { ...p, quantity: p.quantity + 1 }
          : p
      )
    );
  };

  const decreaseQty = (id: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id && p.quantity > 1
          ? { ...p, quantity: p.quantity - 1 }
          : p
      )
    );
  };

  // ✅ Add to cart uses current quantity
  const addToCart = (p: Product) => {
    if (p.stock <= 0) return alert("Out of stock!");

    if (p.quantity > p.stock) {
      alert(`Only ${p.stock} items left!`);
      return;
    }

    // reduce stock by selected quantity
    setProducts((prev) =>
      prev.map((prod) =>
        prod.id === p.id
          ? { ...prod, stock: prod.stock - p.quantity, quantity: 1 }
          : prod
      )
    );

    // update or add cart item
    setCart((prev) => {
      const found = prev.find((i) => i.product.id === p.id);
      if (found) {
        return prev.map((i) =>
          i.product.id === p.id
            ? { ...i, qty: i.qty + p.quantity }
            : i
        );
      }
      return [...prev, { product: p, qty: p.quantity }];
    });
  };

  const removeFromCart = (id: string) => {
    const item = cart.find((i) => i.product.id === id);
    if (!item) return;

    // return stock
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, stock: p.stock + item.qty } : p
      )
    );
    setCart((prev) => prev.filter((i) => i.product.id !== id));
  };

  const cartTotal = useMemo(
    () => cart.reduce((sum, i) => sum + i.product.price * i.qty, 0),
    [cart]
  );

  return (
    <div className="app">
      <Navbar cartCount={cart.length} />
      <main className="main">
        <Routes>
          <Route
            path="/"
            element={
              <ProductList
                products={products}
                onAdd={increaseQty}
                onLess={decreaseQty}
                onAddToCart={addToCart}
              />
            }
          />
          <Route
            path="/product/:id"
            element={
              <ProductDetail
                products={products}
                onAdd={increaseQty}
                onLess={decreaseQty}
                onAddToCart={addToCart}
              />
            }
          />
          <Route path="/add" element={<AddProductForm onAddProduct={addProduct} />} />
          <Route
            path="/cart"
            element={<CartView items={cart} total={cartTotal} onRemove={removeFromCart} onIncrease={function (id: string): void {
              throw new Error("Function not implemented.");
            } } onDecrease={function (id: string): void {
              throw new Error("Function not implemented.");
            } } 
            
            
            />}
          />
        </Routes>
      </main>
    </div>
  );
};

export default App;
