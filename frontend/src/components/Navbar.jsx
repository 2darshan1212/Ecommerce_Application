import { FiShoppingCart, FiUser, FiLogOut } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar({ cartCount, onCartClick }) {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-30">
      <Link to="/" className="text-2xl font-bold text-indigo-600">
        StripeShop
      </Link>

      <div className="flex items-center gap-4">
        {isAuthenticated ? (
          <>
            {/* User Info */}
            <div className="hidden sm:flex items-center gap-2 text-gray-600">
              <FiUser size={18} />
              <span className="text-sm font-medium">{user?.name || user?.email}</span>
            </div>

            {/* Cart Button */}
            <button
              onClick={onCartClick}
              className="relative hover:bg-gray-100 p-2 rounded-lg transition"
            >
              <FiShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-600 hover:text-red-600 hover:bg-gray-100 px-3 py-2 rounded-lg transition"
            >
              <FiLogOut size={18} />
              <span className="hidden sm:inline text-sm">Logout</span>
            </button>
          </>
        ) : (
          <>
            {/* Cart Button (for guests) */}
            <button
              onClick={onCartClick}
              className="relative hover:bg-gray-100 p-2 rounded-lg transition"
            >
              <FiShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Login Button */}
            <Link
              to="/login"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition"
            >
              Login
            </Link>

            {/* Register Button */}
            <Link
              to="/register"
              className="border border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-lg font-medium transition hidden sm:block"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
