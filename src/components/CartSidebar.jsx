import { useCart } from "../context/CartContext";

const CartSidebar = ({ isOpen, onClose }) => {
  const { cartItems, updateQuantity, removeFromCart, total } = useCart();

  return (
    <div
      className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg transform transition-transform ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="p-4 flex justify-between border-b">
        <h2 className="text-xl font-bold">Your Cart</h2>
        <button onClick={onClose}>X</button>
      </div>

      <div className="p-4 space-y-4">
        {cartItems.map((item) => (
          <div key={item.id} className="flex gap-3 items-center">
            <img
              src={item.image}
              alt={item.name}
              className="w-14 h-14 rounded"
            />
            <div className="flex-1">
              <p>{item.name}</p>
              <p>₹{item.price * item.quantity}</p>
              <div className="flex gap-2 mt-1">
                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t">
        <p className="font-bold">Total: ₹{total}</p>
      </div>
    </div>
  );
};

export default CartSidebar;
