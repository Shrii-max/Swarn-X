import { useState } from "react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  return (
    <div
      className="
        bg-white p-4 rounded-xl
        shadow-md hover:shadow-xl
        transform hover:scale-105
        transition-all duration-300
        cursor-pointer
      "
    >
      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
        className="
          h-32 w-full object-cover rounded-lg
          hover:brightness-110 transition duration-300
        "
      />

      {/* Name */}
      <h3 className="mt-3 font-semibold text-lg text-[#0f1111]">
        {product.name}
      </h3>

      {/* Price */}
      <p className="text-[#0f1111] font-bold text-lg">
        ₹{product.price}
      </p>

      {/* Quantity Controls */}
      <div className="flex items-center gap-2 mt-2">
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="
            px-3 py-1
            bg-gray-200 text-[#0f1111]
            hover:bg-[#0f1111] hover:text-white
            rounded transition-all duration-300
          "
        >
          -
        </button>

        <span className="font-semibold text-[#0f1111]">
          {quantity}
        </span>

        <button
          onClick={() => setQuantity(quantity + 1)}
          className="
            px-3 py-1
            bg-gray-200 text-[#0f1111]
            hover:bg-[#0f1111] hover:text-white
            rounded transition-all duration-300
          "
        >
          +
        </button>
      </div>

      {/* Add to Cart Button (YELLOW) */}
      <button
        onClick={() => addToCart(product, quantity)}
        className="
          mt-3 w-full
          bg-orange-400 text-black font-semibold
          py-2 rounded-lg
          hover:bg-orange-500
          active:scale-95
          transition-all duration-300
        "
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;