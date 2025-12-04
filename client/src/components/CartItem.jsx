import { useState } from "react";
import {
  FaChevronDown,
  FaChevronUp,
  FaTrash,
  FaHeart,
  FaRegHeart,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const[isFav, setIsFav] = useState(false);
  return (
    <div className="flex py-4 border-b">
      <button
    //    onClick={toggleFavorite}
        className="absolute top-3 right-3 p-1 rounded-full bg-white bg-opacity-80 hover:bg-gray-100 z-10"
   //     title={isFav ? "Remove from favorites" : "Add to favorites"}
      >
        {isFav ? (
          <FaHeart className="text-red-500" size={16} />
        ) : (
          <FaRegHeart className="text-gray-500" size={16} />
        )}
      </button>
      <div className="w-1/4">
        <Link to={`/product/${item.id}`}>
          <img
            src={item.image}
            alt={item.title}
            className="h-32 w-full object-contain"
          />
        </Link>
      </div>
      <div className="ml-4 flex-1">
        <div className="flex justify-between">
          <Link
            to={`/product/${item.id}`}
            className="text-blue-600 hover:text-orange-500 text-sm font-medium"
          >
            {item.title}
          </Link>
          <span className="font-medium">${item.price.toFixed(2)}</span>
        </div>
        <div className="text-xs text-green-700 mt-1">
          {item.inStock ? "In Stock" : "Out of Stock"}
        </div>
        <div className="text-xs text-gray-500">Sold by: {item.seller}</div>
        <div className="flex items-center mt-2">
          <div className="flex items-center border rounded-md">
            <button
              className="px-2 py-1 text-gray-600 hover:bg-gray-100"
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
            >
              <FaChevronDown size={12} />
            </button>
            <span className="px-2 border-x">{item.quantity}</span>
            <button
              className="px-2 py-1 text-gray-600 hover:bg-gray-100"
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            >
              <FaChevronUp size={12} />
            </button>
          </div>
          <div className="ml-4">
            <button
              className="text-blue-600 hover:text-orange-500 text-xs flex items-center"
              onClick={() => onRemove(item.id)}
            >
              <FaTrash className="mr-1" size={12} />
              Delete
            </button>
          </div>
          <div className="ml-4">
            <button className="text-blue-600 hover:text-orange-500 text-xs">
              Save for later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
