import { FiCheckCircle, FiPackage, FiMail, FiX } from "react-icons/fi";

export default function OrderSuccessModal({ order, email, onClose }) {
  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        {/* Modal */}
        <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-scaleIn">
          {/* Success Header */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-8 text-center text-white relative">
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-white/80 hover:text-white transition"
            >
              <FiX size={24} />
            </button>
            
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <FiCheckCircle className="text-green-500" size={48} />
            </div>
            <h2 className="text-2xl font-bold mb-2">Order Successful!</h2>
            <p className="text-green-100">Thank you for your purchase</p>
          </div>

          {/* Order Details */}
          <div className="p-6">
            {/* Order ID */}
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="flex items-center gap-3 mb-2">
                <FiPackage className="text-gray-500" size={20} />
                <span className="text-sm text-gray-500">Order ID</span>
              </div>
              <p className="font-mono text-sm text-gray-800 break-all">
                {order?._id || order?.orderId || 'N/A'}
              </p>
            </div>

            {/* Email Confirmation */}
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="flex items-center gap-3 mb-2">
                <FiMail className="text-gray-500" size={20} />
                <span className="text-sm text-gray-500">Confirmation sent to</span>
              </div>
              <p className="text-gray-800 font-medium">{email}</p>
            </div>

            {/* Order Summary */}
            {order?.items && order.items.length > 0 && (
              <div className="border-t pt-4 mb-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Order Summary</h3>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {item.name || item.product?.name} × {item.quantity}
                      </span>
                      <span className="font-medium">
                        ₹{(item.price || item.product?.price) * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-3 pt-3 border-t font-bold">
                  <span>Total</span>
                  <span className="text-green-600">₹{order.totalAmount}</span>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={onClose}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white py-3 rounded-lg font-semibold transition shadow-lg shadow-green-500/30"
              >
                Continue Shopping
              </button>
              <p className="text-center text-xs text-gray-400">
                You can track your order status in your account
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
