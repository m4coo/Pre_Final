import React from "react";
import { NavLink } from "react-router-dom";
import { ShoppingCart, Home, PlusCircle } from "lucide-react";

type Props = {
  cartCount: number;
};

const Navbar: React.FC<Props> = ({ cartCount }) => {
  return (
    <header className="navbar">
      <h1 className="navbar-title">🛍️ Product Manager</h1>
      <nav className="navbar-links">
        <NavLink to="/" className="nav-item">
          <Home size={18} /> Home
        </NavLink>
        <NavLink to="/add" className="nav-item">
          <PlusCircle size={18} /> Add Product
        </NavLink>
        <NavLink to="/cart" className="nav-item cart-link">
          <ShoppingCart size={18} /> Cart
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
