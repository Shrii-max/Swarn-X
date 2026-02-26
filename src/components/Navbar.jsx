import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

const Navbar = ({ user, onLoginClick, onCartClick }) => {
  const { cartItems } = useCart();

  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
      <h1 className="text-2xl font-bold text-green-600">BlinkMart</h1>

      <input
        type="text"
        placeholder="Search products..."
        className="w-1/3 px-4 py-2 border rounded-full"
      />

      <div className="flex items-center gap-4">
        {user ? (
          <span>Hi, {user.name}</span>
        ) : (
          <button
            onClick={onLoginClick}
            className="px-4 py-2 bg-green-500 text-white rounded-lg"
          >
            Login
          </button>
        )}

        <button onClick={onCartClick} className="relative">
          <ShoppingCart />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
              {cartItems.length}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default Navbar;

