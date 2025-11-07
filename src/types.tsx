export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  specs?: string;
  rating: number;
  price: number;
  quantity: number; // quantity user selects before adding to cart
  stock: number; // actual stock remaining
  image: string;
};

export type CartItem = {
  product: Product;
  qty: number;
};
