import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import CartSidebar from "./components/CartSidebar";
import { CartProvider } from "./context/CartContext";

function App() {
  const [user, setUser] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);

  const products = [
    {
      id: 1,
      name: "Fresh Apples",
      price: 120,
      image: "https://source.unsplash.com/200x200/?apples",
    },
    {
      id: 2,
      name: "Bananas",
      price: 60,
      image: "https://source.unsplash.com/200x200/?bananas",
    },
    {
      id: 3,
      name: "Milk",
      price: 50,
      image: "https://source.unsplash.com/200x200/?milk",
    },
    {
      id: 4,
      name: "Bread",
      price: 40,
      image: "https://source.unsplash.com/200x200/?bread",
    },
  ];

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-100">
        <Navbar
          user={user}
          onLoginClick={() => setUser({ name: "User" })}
          onCartClick={() => setCartOpen(true)}
        />

        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <CartSidebar
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
        />
      </div>
    </CartProvider>
  );
}

export default App;
