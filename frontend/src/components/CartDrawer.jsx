import { FiX, FiTrash2 } from "react-icons/fi";

export default function CartDrawer({ cart, onClose, onRemove, onCheckout }) {
  const items = cart?.items || [];
  const total = cart?.totalAmount || 0;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 shadow-2xl animate-slideIn flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-xl font-semibold">Your Cart ({items.length} items)</h2>
          <button onClick={onClose} className="hover:bg-gray-100 p-1 rounded">
            <FiX size={22} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 && (
            <p className="text-gray-500 text-center mt-10">
              Your cart is empty 🛒
            </p>
          )}

          {items.map((item) => (
            <div
              key={item.product?._id || item._id}
              className="flex items-center justify-between bg-gray-50 p-4 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <img 
                  src={item.product?.image || "https://via.placeholder.com/50"} 
                  alt={item.product?.name}
                  className="w-12 h-12 object-cover rounded"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/50?text=No+Image";
                  }}
                />
                <div>
                  <p className="font-medium">{item.product?.name || "Product"}</p>
                  <p className="text-sm text-gray-500">
                    ₹{item.product?.price || 0} × {item.quantity}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">
                  ₹{(item.product?.price || 0) * item.quantity}
                </span>
                <button
                  onClick={() => onRemove(item.product?._id)}
                  className="text-red-500 hover:bg-red-50 p-2 rounded"
                >
                  <FiTrash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-5 border-t">
          <div className="flex justify-between mb-4 text-lg font-semibold">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <button
            onClick={onCheckout}
            disabled={items.length === 0}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium transition disabled:bg-gray-400"
          >
            Proceed to Checkout
          </button>

          <button
            onClick={onClose}
            className="w-full mt-3 border py-3 rounded-lg hover:bg-gray-100"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </>
  );
}
