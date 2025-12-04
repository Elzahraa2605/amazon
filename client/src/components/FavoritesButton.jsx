// src/components/FavoritesButton.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { useWishlistStore } from "../store/wishlistStore";

const FavoritesButton = () => {
  const [favoritesCount, setFavoritesCount] = useState(0);
  const { wishlistItems } = useWishlistStore();

  useEffect(() => {
    const updateCount = () => {
      setFavoritesCount(wishlistItems.length);
    };

    updateCount();
    
    // Listen to custom wishlistUpdated event
    window.addEventListener("wishlistUpdated", updateCount);
    
    return () => {
      window.removeEventListener("wishlistUpdated", updateCount);
    };
  }, [wishlistItems]);

  return (
    <Link
      to="/favorites"
      className="relative p-2 text-white hover:border border-white rounded cursor-pointer flex flex-col items-center"
      title="Favorites"
    >
      <FaHeart className="h-6 w-6 text-gray-200 hover:text-red-500" />
      <span className="text-xs mt-1">Favorites</span>
      {favoritesCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-[#f08804] text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
          {favoritesCount}
        </span>
      )}
    </Link>
  );
};

export default FavoritesButton;
