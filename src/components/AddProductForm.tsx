import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import type{ Product } from "../types";

type Props = { onAddProduct: (p: Product) => void };

type FormData = {
  name: string;
  category: string;
  description: string;
  price: string;
  stock: string;
  image: string;
};

const AddProductForm: React.FC<Props> = ({ onAddProduct }) => {
  const [form, setForm] = useState<FormData>({
    name: "",
    category: "Accessories",
    description: "",
    price: "",
    stock: "",
    image: "",
  });

  const categories = ["Accessories", "Gadgets", "Electronics", "Apparel", "Others"];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.stock)
      return alert("Please fill all required fields!");

    const newProduct: Product = {
      id: uuidv4(),
      name: form.name,
      category: form.category,
      description: form.description,
      specs: "",
      rating: 0,
      price: Number(form.price),
      quantity: 1,
      stock: Number(form.stock),
      image: form.image || "https://via.placeholder.com/200",
    };

    onAddProduct(newProduct);
    alert("Product added successfully!");
    setForm({
      name: "",
      category: "Accessories",
      description: "",
      price: "",
      stock: "",
      image: "",
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add Product</h2>
      <input name="name" placeholder="Product Name*" value={form.name} onChange={handleChange} />
      <select name="category" value={form.category} onChange={handleChange}>
        {categories.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} />
      <input name="price" placeholder="Price*" value={form.price} onChange={handleChange} />
      <input name="stock" placeholder="Stock*" value={form.stock} onChange={handleChange} />
      <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} />
      <button type="submit">Add Product</button>
    </form>
  );
};

export default AddProductForm;
