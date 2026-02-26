import { MapPin, Search, ShoppingCart, ChevronDown } from "lucide-react";
import { useCart } from "../context/CartContext";

const Navbar = ({ user, onLoginClick, onCartClick }) => {
  const { cartItems } = useCart();

  return (
    <nav className="w-full bg-white border-b shadow-sm">
      <div className="max-w-[1500px] mx-auto flex items-center gap-6 px-6 py-3">

        {/* Logo */}
        <div className="flex items-end gap-1 cursor-pointer select-none">
          <span className="text-3xl font-bold text-[#0f1111]">
            Swarn
          </span>
          <span className="text-orange-400 text-3xl font-bold">
            X
          </span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 cursor-pointer transition">
          <MapPin size={18} className="text-[#0f1111]" />
          <div className="leading-tight">
            <div className="text-xs text-gray-500">
              Delivering to Bhopal
            </div>
            <div className="font-semibold text-[#0f1111]">
              Update location
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex flex-1 items-center border border-gray-300 rounded-lg overflow-hidden h-11">

          <div className="px-3 bg-gray-100 flex items-center gap-1 text-sm text-[#0f1111]">
            All <ChevronDown size={14} />
          </div>

          <input
            type="text"
            placeholder="Search Swarn-X"
            className="flex-1 px-3 outline-none text-[#0f1111]"
          />

          <button className="bg-orange-400 hover:bg-orange-500 px-5 h-full flex items-center transition">
            <Search size={18} className="text-black" />
          </button>
        </div>

        {/* Language */}
        <div className="flex items-center gap-1 font-semibold text-[#0f1111] cursor-pointer">
          EN <ChevronDown size={14} />
        </div>

        {/* Account */}
        <div
          onClick={onLoginClick}
          className="leading-tight cursor-pointer hover:text-orange-400 transition"
        >
          <div className="text-xs text-gray-500">
            Hello, {user ? user.name : "sign in"}
          </div>
          <div className="font-semibold text-[#0f1111]">
            Account & Lists
          </div>
        </div>

        {/* Orders */}
        <div className="leading-tight cursor-pointer hover:text-orange-400 transition">
          <div className="text-xs text-gray-500">
            Returns
          </div>
          <div className="font-semibold text-[#0f1111]">
            & Orders
          </div>
        </div>

        {/* Cart */}
        <div
          onClick={onCartClick}
          className="flex items-center gap-1 relative cursor-pointer text-[#0f1111] hover:text-orange-400 transition"
        >
          <ShoppingCart size={24} />
          <span className="font-semibold">Cart</span>

          {cartItems.length > 0 && (
            <span className="absolute -top-2 left-4 text-orange-400 text-xs font-bold">
              {cartItems.length}
            </span>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;