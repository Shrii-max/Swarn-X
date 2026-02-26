import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import CartSidebar from "./components/CartSidebar";
import { CartProvider } from "./context/CartContext";
import Footer from "./components/Footer";

function App() {
  const [user, setUser] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);

  const products = [
    {
      id: 1,
      name: "Boat Headphones",
      price: 1999,
      image: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd"
    },
    {
      id: 2,
      name: "Wireless Mouse",
      price: 699,
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46"
    },
    {
      id: 3,
      name: "Smart Watch",
      price: 2499,
      image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b"
    },
    {
      id: 4,
      name: "Bluetooth Speaker",
      price: 1499,
      image: "https://images.unsplash.com/photo-1589003077984-894e133dabab"
    },
    {
      id: 5,
      name: "Gaming Keyboard",
      price: 1799,
      image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8"
    },
    {
      id: 6,
      name: "Laptop Backpack",
      price: 999,
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
    },
    {
      id: 7,
      name: "Phone Stand",
      price: 299,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    },
    {
      id: 8,
      name: "Power Bank",
      price: 1299,
      image: "https://images.unsplash.com/photo-1585386959984-a41552231658"
    },
    {
      id: 9,
      name: "USB Cable",
      price: 199,
      image: "https://images.unsplash.com/photo-1580894894513-541e068a3e2b"
    },
    {
      id: 10,
      name: "LED Desk Lamp",
      price: 899,
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511"
    },
    {
      id: 11,
      name: "TWS Earbuds",
      price: 1599,
      image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb"
    },
    {
      id: 12,
      name: "Phone Cover",
      price: 249,
      image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12"
    },
    {
      id: 13,
      name: "Mechanical Keyboard",
      price: 3499,
      image: "https://images.unsplash.com/photo-1555685812-4b943f1cb0eb"
    },
    {
      id: 14,
      name: "Gaming Controller",
      price: 2199,
      image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7"
    },
    {
      id: 15,
      name: "Portable SSD",
      price: 4999,
      image: "https://images.unsplash.com/photo-1587202372616-b43abea06c2a"
    },
    {
      id: 16,
      name: "Tablet Stand",
      price: 599,
      image: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6"
    },
    {
      id: 17,
      name: "Bluetooth Neckband",
      price: 1199,
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90"
    },
    {
      id: 18,
      name: "Webcam HD",
      price: 1899,
      image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04"
    },
    {
      id: 19,
      name: "Wireless Charger",
      price: 999,
      image: "https://images.unsplash.com/photo-1582719478185-219d1d0de6f9"
    },
    {
      id: 20,
      name: "Mini Speaker",
      price: 799,
      image: "https://images.unsplash.com/photo-1583225157630-47f7c54a5ab1"
    }
  ];

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-100">

        <Navbar
          user={user}
          onLoginClick={() => setUser({ name: "User" })}
          onCartClick={() => setCartOpen(true)}
        />

        {/* 👇 FIXED NAVBAR SPACE */}
        <div className="pt-[72px] p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <CartSidebar
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
        />

        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;