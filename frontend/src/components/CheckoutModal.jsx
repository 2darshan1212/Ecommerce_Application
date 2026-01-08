import { useState } from "react";
import { FiX } from "react-icons/fi";

export default function CheckoutModal({ cart, user, onClose, onCheckout, loading }) {
  const [email, setEmail] = useState(user?.email || "");
  
  const items = cart?.items || [];
  const total = cart?.totalAmount || 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter your email");
      return;
    }
    onCheckout(email);
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
      >
        {/* Modal */}
        <div 
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-xl w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b sticky top-0 bg-white">
            <h2 className="text-xl font-bold">Checkout</h2>
            <button onClick={onClose} className="hover:bg-gray-100 p-1 rounded">
              <FiX size={22} />
            </button>
          </div>

          {/* Content */}
          <div className="p-5">
            {/* Order Summary */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3 text-gray-700">Order Summary</h3>
              {items.length > 0 ? (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div 
                      key={item.product?._id} 
                      className="flex justify-between text-sm bg-gray-50 p-3 rounded"
                    >
                      <div>
                        <span className="font-medium">{item.product?.name}</span>
                        <span className="text-gray-500"> × {item.quantity}</span>
                      </div>
                      <span className="font-semibold">
                        ₹{(item.product?.price || 0) * item.quantity}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between font-bold text-lg pt-3 border-t">
                    <span>Total:</span>
                    <span className="text-indigo-600">₹{total}</span>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No items in cart</p>
              )}
            </div>

            {/* Email Form */}
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Order confirmation will be sent to this email
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || items.length === 0}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition disabled:bg-gray-400"
              >
                {loading ? "Processing..." : `Pay ₹${total}`}
              </button>
            </form>

            <button
              onClick={onClose}
              className="mt-3 w-full border py-3 rounded-lg hover:bg-gray-100 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
