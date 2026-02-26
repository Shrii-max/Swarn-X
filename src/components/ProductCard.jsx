import { useState } from "react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.name}
        className="h-32 w-full object-cover rounded-lg"
      />
      <h3 className="mt-3 font-semibold">{product.name}</h3>
      <p className="text-green-600 font-bold">₹{product.price}</p>

      <div className="flex items-center gap-2 mt-2">
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="px-2 bg-gray-200 rounded"
        >
          -
        </button>
        <span>{quantity}</span>
        <button
          onClick={() => setQuantity(quantity + 1)}
          className="px-2 bg-gray-200 rounded"
        >
          +
        </button>
      </div>

      <button
        onClick={() => addToCart(product, quantity)}
        className="mt-3 w-full bg-green-500 text-white py-2 rounded-lg"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;

