import { MapPin, Search, ShoppingCart, ChevronDown } from "lucide-react";
import { useCart } from "../context/CartContext";

const Navbar = ({ user, onLoginClick, onCartClick }) => {
  const { cartItems } = useCart();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b shadow-sm">
      
      <div className="max-w-[1500px] mx-auto flex items-center gap-6 px-6 py-3">

        {/* Logo */}
        <div className="text-3xl font-bold cursor-pointer select-none">
          Swarn<span className="text-orange-400">X</span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gray-100 cursor-pointer transition">
          <MapPin size={18} />
          <div className="leading-tight">
            <div className="text-xs text-gray-500">Delivering to Bhopal</div>
            <div className="font-semibold text-sm">Update location</div>
          </div>
        </div>

        {/* Search */}
        <div className="flex flex-1 h-12 rounded-full overflow-hidden border bg-white shadow-sm">
          <div className="px-4 bg-gray-100 flex items-center text-sm">
            All <ChevronDown size={14} />
          </div>

          <input
            type="text"
            placeholder="Search Swarn-X"
            className="flex-1 px-4 outline-none"
          />

          <button className="bg-orange-400 px-6 hover:bg-orange-500 transition">
            <Search size={18} />
          </button>
        </div>

        {/* Sign In */}
        <button
          onClick={onLoginClick}
          className="px-4 py-2 rounded-full bg-black text-white font-semibold hover:bg-gray-800 transition"
        >
          {user ? user.name : "Sign In"}
        </button>

        {/* Orders */}
        <div
          className="px-4 py-2 rounded-lg font-semibold cursor-pointer
          hover:bg-black hover:text-white transition-all duration-300"
        >
          Orders
        </div>

        {/* Cart */}
        <div
          onClick={onCartClick}
          className="relative flex items-center gap-2 px-4 py-2 rounded-lg
          bg-gray-100 cursor-pointer font-semibold
          hover:bg-black hover:text-white transition-all duration-300"
        >
          <ShoppingCart size={20} />
          <span>Cart</span>

          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
              {cartItems.length}
            </span>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;