import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useWishlistStore } from "../store/wishlistStore";
import { useAuthStore } from "../store/authStore";
import { useCartStore } from "../store/cartStore";
import { FaTrash, FaShoppingCart } from "react-icons/fa";

const Favorites = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { wishlist, isLoading, getWishlist, removeFromWishlist } = useWishlistStore();
  const { addToCart } = useCartStore();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
      return;
    }
    getWishlist();
  }, [isAuthenticated, navigate, getWishlist]);

  const handleRemoveFromFavorites = async (product_id) => {
    try {
      await removeFromWishlist(product_id);
      window.dispatchEvent(new Event('wishlistUpdated'));
      // Refresh wishlist after removal
      await getWishlist();
      toast.success("Removed from wishlist");
    } catch (error) {
      console.error("Failed to remove from favorites:", error);
      toast.error("Failed to remove from favorites");
    }
  };

  const handleAddToCart = async (product_id) => {
    try {
      await addToCart(product_id, 1);
      toast.success("Item added to cart!");
    } catch (error) {
      console.error("Failed to add to cart:", error);
      toast.error("Failed to add to cart");
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
        </div>
      </div>
    );
  }

  const favoriteItems = wishlist?.items || [];

  if (favoriteItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Your Favorites is Empty
          </h1>
          <p className="text-gray-600 mb-6">
            You haven't added any items to your favorites yet.
          </p>
          <Link
            to="/"
            className="bg-[#FFD814] hover:bg-[#F7CA00] text-black font-medium py-2 px-6 rounded-md shadow-sm"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Your Favorites</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {favoriteItems.map((item) => {
          const product = item.Product || item;
          return (
            <div
              key={product.product_id}
              className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {product.short_desc || product.description}
                </p>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-lg font-bold text-gray-900">
                    ${product.base_price || product.price || '0'}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAddToCart(product.product_id)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1 rounded text-sm"
                      title="Add to cart"
                    >
                      <FaShoppingCart />
                    </button>
                    <button
                      onClick={() =>
                        handleRemoveFromFavorites(product.product_id)
                      }
                      className="text-red-600 hover:text-red-800 transition-colors"
                      title="Remove from favorites"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Favorites;
