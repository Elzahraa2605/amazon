import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import defaultImage from "../assets/default-product.png";
import {
  FaStar,
  FaRegStar,
  FaStarHalfAlt,
  FaHeart,
  FaRegHeart,
} from "react-icons/fa";
import { useCartStore } from "../store/cartStore";
import { useAuthStore } from "../store/authStore";
import { useWishlistStore } from "../store/wishlistStore";

const ProductCard = ({ product }) => {
  const [isFav, setIsFav] = useState(false);
  const [isHeartAnimating, setIsHeartAnimating] = useState(false);
  const { addToCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlistStore();
  const [isAdding, setIsAdding] = useState(false);

  // Check if product is in wishlist on mount
  useEffect(() => {
    let mounted = true;
    const check = async () => {
      try {
        const inList = await isInWishlist(product.product_id);
        if (mounted) setIsFav(!!inList);
      } catch (e) {
        console.error('Failed to check wishlist:', e);
      }
    };
    if (product?.product_id) check();
    return () => {
      mounted = false;
    };
  }, [product, isInWishlist]);

  const handleToggleFavorite = async (e) => {
    e.preventDefault();
    if (!isAuthenticated()) {
      toast.error("Please login to add items to favorites");
      return;
    }

    try {
      // Trigger animation
      setIsHeartAnimating(true);
      setTimeout(() => setIsHeartAnimating(false), 500);

      if (isFav) {
        await removeFromWishlist(product.product_id);
        toast.success("Removed from wishlist");
      } else {
        await addToWishlist(product.product_id);
        toast.success("Added to wishlist");
      }
      setIsFav(!isFav);
      
      // Dispatch custom event to update FavoritesButton count
      window.dispatchEvent(new Event('wishlistUpdated'));
    } catch (error) {
      console.error("Failed to update favorites:", error);
      toast.error("Failed to update favorites");
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated()) {
      toast.error("Please login to add items to cart");
      return;
    }
    
    setIsAdding(true);
    try {
      await addToCart(product.product_id, 1);
      toast.success("Item added to cart!");
    } catch (error) {
      console.error("Failed to add to cart:", error);
      toast.error("Failed to add to cart");
    } finally {
      setIsAdding(false);
    }
  };
  const renderRating = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-yellow-400" />);
      }
    }
    return stars;
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-200">
      <div className="relative h-48 mb-4">
        <button
          onClick={handleToggleFavorite}
          className={`absolute top-3 right-3 p-2 rounded-full bg-white bg-opacity-80 hover:bg-gray-100 z-10 transition-transform duration-300 ${
            isHeartAnimating ? "scale-125" : "scale-100"
          }`}
          title={isFav ? "Remove from favorites" : "Add to favorites"}
        >
          {isFav ? (
            <FaHeart className="text-red-500" />
          ) : (
            <FaRegHeart className="text-gray-500 group-hover:text-red-300" />
          )}
        </button>
        <img
          src={ defaultImage}
          alt={product.name || product.slug || `product-${product.product_id}`}
          className="w-full h-full object-contain"
        />
        {product.deal && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
            {product.deal}
          </div>
        )}
      </div>

      <h3 className="text-sm font-medium text-gray-900 mb-1 line-clamp-2 h-10">
        {product.name}
      </h3>

      <div className="flex items-center mb-1">
        <div className="flex">{renderRating(product.rating ?? 4.5)}</div>
        {product.reviewCount && (
          <span className="text-xs text-blue-600 ml-1">{product.reviewCount}</span>
        )}
      </div>

      <div className="mb-2">
        <span className="text-sm text-red-700 font-semibold">
          {typeof product.base_price !== 'undefined' ? `$${Number(product.base_price).toFixed(2)}` : product.price || "-"}
        </span>
        {product.originalPrice && (
          <span className="text-xs text-gray-500 line-through ml-2">{product.originalPrice}</span>
        )}
      </div>

      {product.prime && (
        <div className="flex items-center mb-2">
          <img
            src="https://www.nicepng.com/png/full/16-167642_amazon-prime-logo-prime-amazon.png"
            alt="Prime"
            className="h-4"
          />
          <span className="text-xs text-gray-600 ml-1">Prime</span>
        </div>
      )}

      <button 
        onClick={handleAddToCart}
        disabled={isAdding}
        className="w-full bg-yellow-400 hover:bg-yellow-500 text-sm py-1 rounded-md font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isAdding ? "Adding..." : "Add to Cart"}
      </button>
    </div>
  );
};

export default ProductCard;
