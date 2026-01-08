export default function ProductCard({ product, onAdd, loading }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-cover rounded-lg bg-gray-100"
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/150?text=No+Image";
        }}
      />
      <h3 className="mt-3 font-semibold text-gray-800">{product.name}</h3>
      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
      <p className="text-indigo-600 font-bold mt-2 text-lg">₹{product.price}</p>
      <p className="text-sm text-gray-400">Stock: {product.stock}</p>

      <button
        onClick={onAdd}
        disabled={loading || product.stock === 0}
        className="mt-3 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 transition"
      >
        {loading ? "Adding..." : product.stock === 0 ? "Out of Stock" : "Add to Cart"}
      </button>
    </div>
  );
}
