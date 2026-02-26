import { useCart } from "../context/CartContext";

const CartSidebar = ({ isOpen, onClose }) => {
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  // ---------- BILL LOGIC ----------
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handlingCharge = subtotal > 0 ? 12 : 0;
  const deliveryCharge = subtotal > 300 ? 0 : subtotal > 0 ? 25 : 0;
  const gst = subtotal * 0.05;
  const total = subtotal + handlingCharge + deliveryCharge + gst;

  return (
    <div
      className={`fixed top-0 right-0 h-full w-[380px] bg-white/90 backdrop-blur-lg shadow-2xl border-l z-50 transform transition-transform duration-500 ease-in-out ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* HEADER */}
      <div className="p-5 flex justify-between items-center border-b bg-white/70 backdrop-blur-md">
        <h2 className="text-xl font-bold tracking-tight">Your Cart 🛒</h2>

        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-gray-100 hover:bg-red-500 hover:text-white transition-all duration-300"
        >
          ✕
        </button>
      </div>

      {/* CART ITEMS */}
      <div className="p-4 space-y-4 overflow-y-auto h-[55%]">
        {cartItems.length === 0 ? (
          <p className="text-center text-gray-400 mt-10">
            Your cart is empty 😅
          </p>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-3 p-3 rounded-xl bg-white shadow-md hover:shadow-lg transition"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-lg object-cover"
              />

              <div className="flex-1">
                <h3 className="font-semibold text-sm">{item.name}</h3>
                <p className="text-green-600 font-bold">
                  ₹{item.price * item.quantity}
                </p>

                {/* CONTROLS */}
                <div className="flex items-center gap-2 mt-2">

                  {/* QUANTITY */}
                  <div className="flex items-center bg-gray-100 rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="px-2 py-1 hover:bg-gray-200 transition"
                    >
                      -
                    </button>

                    <span className="px-3 font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="px-2 py-1 hover:bg-gray-200 transition"
                    >
                      +
                    </button>
                  </div>

                  {/* PREMIUM REMOVE BUTTON */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="
                      relative overflow-hidden
                      px-3 py-1 text-xs font-semibold
                      border border-red-400 text-red-500
                      rounded-md transition-all duration-300
                      hover:text-white hover:scale-105
                      hover:shadow-lg group
                    "
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-red-500 via-red-600 to-red-700 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100 z-0"></span>
                    <span className="relative z-10">Remove</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* BILL SECTION */}
      <div className="absolute bottom-0 w-full bg-white border-t shadow-inner p-4 space-y-2">
        <h3 className="font-bold text-lg mb-2">Bill Details</h3>

        <div className="flex justify-between text-sm">
          <span>Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span>Handling Charge</span>
          <span>₹{handlingCharge}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span>Delivery</span>
          <span>
            {deliveryCharge === 0 ? (
              <span className="text-green-600 font-semibold">FREE</span>
            ) : (
              `₹${deliveryCharge}`
            )}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span>GST (5%)</span>
          <span>₹{gst.toFixed(2)}</span>
        </div>

        <hr />

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>₹{total.toFixed(2)}</span>
        </div>

        <button className="w-full py-2 rounded-xl bg-green-500 hover:bg-green-600 text-white font-semibold transition-all duration-300 hover:scale-[1.02]">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartSidebar;