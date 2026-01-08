import { useEffect, useState } from "react";
import { getAllProducts } from "../api/productApi";
import { getCart, addToCart, removeFromCart } from "../api/cartApi";
import { createOrder } from "../api/orderApi";
import { createPaymentIntent } from "../api/paymentApi";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";
import CartDrawer from "../components/CartDrawer";
import CheckoutModal from "../components/CheckoutModal";
import OrderSuccessModal from "../components/OrderSuccessModal";
import { useAuth } from "../context/AuthContext";
import { FiSearch, FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], totalAmount: 0 });
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [addingToCart, setAddingToCart] = useState(null); // Track which product is being added
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [productsLoading, setProductsLoading] = useState(true);
  const [orderSuccess, setOrderSuccess] = useState(null); // Store successful order details
  
  // Pagination state
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalProducts: 0,
    hasNextPage: false,
    hasPrevPage: false
  });
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");

  // Load products
  const loadProducts = async (page = 1) => {
    try {
      setProductsLoading(true);
      const data = await getAllProducts({
        page,
        limit: 8,
        search,
        sortBy,
        sortOrder
      });
      setProducts(data.products || []);
      setPagination(data.pagination || {
        currentPage: 1,
        totalPages: 1,
        totalProducts: 0,
        hasNextPage: false,
        hasPrevPage: false
      });
    } catch (error) {
      console.error("Failed to load products:", error);
    } finally {
      setProductsLoading(false);
    }
  };

  // Load products on mount and when filters change
  useEffect(() => {
    loadProducts(1);
  }, [search, sortBy, sortOrder]);

  // Load cart when user is authenticated
  useEffect(() => {
    async function loadCart() {
      if (!isAuthenticated || !user?._id) return;
      try {
        const data = await getCart(user._id);
        setCart(data.cart || { items: [], totalAmount: 0 });
      } catch (error) {
        console.error("Failed to load cart:", error);
      }
    }
    loadCart();
  }, [isAuthenticated, user]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
  };

  const handlePageChange = (newPage) => {
    loadProducts(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = async (product) => {
    if (!isAuthenticated) {
      alert("Please login to add items to cart");
      return;
    }
    try {
      setAddingToCart(product._id); // Set the specific product ID
      const response = await addToCart(user._id, product._id);
      setCart(response.data.cart || { items: [], totalAmount: 0 });
    } catch (error) {
      console.error("Failed to add to cart:", error);
      alert("Failed to add to cart");
    } finally {
      setAddingToCart(null); // Clear loading state
    }
  };

  const handleRemoveFromCart = async (productId) => {
    if (!isAuthenticated) return;
    try {
      const response = await removeFromCart(user._id, productId);
      setCart(response.data.cart || { items: [], totalAmount: 0 });
    } catch (error) {
      console.error("Failed to remove from cart:", error);
      alert("Failed to remove item");
    }
  };

  const handleCheckout = async (email) => {
    if (!isAuthenticated || cart.items.length === 0) return;
    
    try {
      setCheckoutLoading(true);
      
      // Create order
      const orderResponse = await createOrder({
        userId: user._id,
        email: email,
        items: cart.items,
        totalAmount: cart.totalAmount
      });

      if (!orderResponse.success) {
        throw new Error(orderResponse.error || "Failed to create order");
      }

      // Create payment intent
      const paymentResponse = await createPaymentIntent({
        items: cart.items.map(item => ({
          price: item.product.price,
          quantity: item.quantity
        })),
        amount: cart.totalAmount
      });

      if (paymentResponse.clientSecret) {
        // Show success modal instead of alert
        setOrderSuccess({
          order: orderResponse.order,
          email: email
        });
        setCart({ items: [], totalAmount: 0 });
        setCheckoutOpen(false);
        setCartOpen(false);
      }
    } catch (error) {
      console.error("Checkout failed:", error);
      alert(error.message || "Checkout failed. Please try again.");
    } finally {
      setCheckoutLoading(false);
    }
  };

  const cartItemCount = cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        cartCount={cartItemCount}
        onCartClick={() => setCartOpen(true)} 
      />

      {/* Hero Section */}
      <div className="bg-linear-to-r from-indigo-600 to-purple-600 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to StripeShop</h1>
          <p className="text-lg opacity-90 mb-8">Discover amazing products at great prices</p>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-xl mx-auto">
            <div className="flex bg-white rounded-lg overflow-hidden shadow-lg">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search products..."
                className="flex-1 px-4 py-3 text-gray-800 outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-indigo-700 hover:bg-indigo-800 transition"
              >
                <FiSearch size={20} />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Filters & Sort */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-sm">
          <div className="text-gray-600">
            {pagination.totalProducts > 0 ? (
              <span>
                Showing <strong>{(pagination.currentPage - 1) * 8 + 1}</strong> - <strong>{Math.min(pagination.currentPage * 8, pagination.totalProducts)}</strong> of <strong>{pagination.totalProducts}</strong> products
              </span>
            ) : (
              <span>No products found</span>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [newSortBy, newSortOrder] = e.target.value.split('-');
                setSortBy(newSortBy);
                setSortOrder(newSortOrder);
              }}
              className="px-4 py-2 border rounded-lg bg-white text-gray-700 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="createdAt-desc">Newest First</option>
              <option value="createdAt-asc">Oldest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-8">
        {productsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow p-4 animate-pulse">
                <div className="h-40 bg-gray-200 rounded-lg mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-1/3 mb-3"></div>
                <div className="h-10 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No products found</h3>
            <p className="text-gray-500 mb-4">
              {search ? `No results for "${search}"` : "No products available yet"}
            </p>
            {search && (
              <button
                onClick={() => { setSearch(""); setSearchInput(""); }}
                className="text-indigo-600 hover:underline"
              >
                Clear search
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((p) => (
                <ProductCard 
                  key={p._id} 
                  product={p} 
                  onAdd={() => handleAddToCart(p)}
                  loading={addingToCart === p._id}
                />
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => handlePageChange(pagination.currentPage - 1)}
                  disabled={!pagination.hasPrevPage}
                  className="flex items-center gap-1 px-4 py-2 border rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  <FiChevronLeft size={18} />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-1">
                  {[...Array(pagination.totalPages)].map((_, i) => {
                    const pageNum = i + 1;
                    // Show first, last, current, and adjacent pages
                    if (
                      pageNum === 1 ||
                      pageNum === pagination.totalPages ||
                      Math.abs(pageNum - pagination.currentPage) <= 1
                    ) {
                      return (
                        <button
                          key={pageNum}
                          onClick={() => handlePageChange(pageNum)}
                          className={`w-10 h-10 rounded-lg transition ${
                            pageNum === pagination.currentPage
                              ? "bg-indigo-600 text-white"
                              : "hover:bg-gray-100"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    } else if (
                      pageNum === pagination.currentPage - 2 ||
                      pageNum === pagination.currentPage + 2
                    ) {
                      return <span key={pageNum} className="px-2">...</span>;
                    }
                    return null;
                  })}
                </div>

                <button
                  onClick={() => handlePageChange(pagination.currentPage + 1)}
                  disabled={!pagination.hasNextPage}
                  className="flex items-center gap-1 px-4 py-2 border rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  <span>Next</span>
                  <FiChevronRight size={18} />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Cart Drawer */}
      {cartOpen && (
        <CartDrawer 
          cart={cart}
          onClose={() => setCartOpen(false)}
          onRemove={handleRemoveFromCart}
          onCheckout={() => {
            if (!isAuthenticated) {
              alert("Please login to checkout");
              return;
            }
            setCheckoutOpen(true);
          }}
        />
      )}

      {/* Checkout Modal */}
      {checkoutOpen && (
        <CheckoutModal
          cart={cart}
          user={user}
          onClose={() => setCheckoutOpen(false)}
          onCheckout={handleCheckout}
          loading={checkoutLoading}
        />
      )}

      {/* Order Success Modal */}
      {orderSuccess && (
        <OrderSuccessModal
          order={orderSuccess.order}
          email={orderSuccess.email}
          onClose={() => setOrderSuccess(null)}
        />
      )}
    </div>
  );
}
