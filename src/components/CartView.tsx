import React from "react";
import type{ CartItem } from "../types";

type Props = {
  items: CartItem[];
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
  total: number;
};

const CartView: React.FC<Props> = ({ items, onIncrease, onDecrease, onRemove, total }) => {
  if (items.length === 0) return <p className="empty">Your cart is empty.</p>;
  return (
    <section className="cart">
      <h2>Your Cart</h2>
      <table>
        <thead>
          <tr><th>Item</th><th>Qty</th><th>Price</th><th>Subtotal</th><th></th></tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.product.id}>
              <td>{i.product.name}</td>
              <td>
                <button onClick={() => onDecrease(i.product.id)}>-</button>
                {i.qty}
                <button onClick={() => onIncrease(i.product.id)}>+</button>
              </td>
              <td>₱{i.product.price.toFixed(2)}</td>
              <td>₱{(i.product.price * i.qty).toFixed(2)}</td>
              <td><button onClick={() => onRemove(i.product.id)}>Remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Total: ₱{total.toFixed(2)}</h3>
    </section>
  );
};

export default CartView;
