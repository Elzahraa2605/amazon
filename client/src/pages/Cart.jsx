import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCartStore } from "../store/cartStore";
import { useAuthStore } from "../store/authStore";
import OrderSummary from "../components/OrderSummary";
import Coupon from "../components/Coupon";
import { FaTrash } from "react-icons/fa";

const Cart = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const { cart, cartItems, isLoading, removeFromCart, updateCartItem, getCart } = useCartStore();
  const [discount, setDiscount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState("");

  useEffect(() => {
    if (isAuthenticated()) {
      getCart();
    }
  }, [isAuthenticated, getCart]);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.product?.base_price || 0) * item.quantity,
    0
  );
  const itemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleApplyCoupon = (discountPercent) => {
    if (!discountPercent) {
      setDiscount(0);
      setAppliedCoupon("");
      return;
    }
    const newDiscount = (subtotal * discountPercent) / 100;
    setDiscount(newDiscount);
    setAppliedCoupon(`${discountPercent}%`);
  };

  const handleUpdateQuantity = (product_id, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(product_id);
      return;
    }
    updateCartItem(product_id, newQuantity);
  };

  const handleRemoveItem = (product_id) => {
    removeFromCart(product_id);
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

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <svg
              className="w-24 h-24 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Your cart</h1>
          <p className="text-gray-600 mb-6">
            Your shopping cart is currently empty.
          </p>
          {user ? (
            <Link
              to="/"
              className="bg-[#FFD814] hover:bg-[#F7CA00] text-black font-medium py-2 px-6 rounded-md shadow-sm"
            >
              Continue Shopping
            </Link>
          ) : (
            <Link
              to="/login"
              className="bg-[#FFD814] hover:bg-[#F7CA00] text-black font-medium py-2 px-6 rounded-md shadow-sm"
            >
              Login to Shop
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left side - Cart items */}
          <div className="lg:w-2/3">
            <div className="bg-white p-4 rounded-md shadow-sm">
              <div className="flex items-center justify-between border-b pb-4">
                <h1 className="text-2xl font-medium">Shopping Cart</h1>
                <span className="text-sm text-gray-500">{itemsCount} items</span>
              </div>

              <div className="space-y-4 mt-4">
                {cartItems.map((item) => (
                  <div
                    key={item.item_id}
                    className="flex items-center border-b pb-4 last:border-b-0"
                  >
                    <img
                      src={item.product?.image || "https://via.placeholder.com/80"}
                      alt={item.product?.name}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div className="flex-1 ml-4">
                      <h3 className="font-semibold text-gray-800">
                        {item.product?.name}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        ${((item.product?.base_price || 0) * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={item.quantity}
                        onChange={(e) =>
                          handleUpdateQuantity(item.item_id, parseInt(e.target.value))
                        }
                        className="px-3 py-1 border border-gray-300 rounded bg-white text-black"
                      >
                        {Array.from({ length: item.product?.stock_quantity || 1 }, (_, i) => (
                          <option key={i + 1} value={i + 1}>
                            {i + 1}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      onClick={() => handleRemoveItem(item.item_id)}
                      className="ml-4 text-red-600 hover:text-red-800"
                    >
                      <FaTrash />
                    </button>
                  </div>
                ))}
              </div>

              <div className="py-4 text-right text-lg font-medium mt-4">
                Subtotal ({itemsCount} {itemsCount === 1 ? "item" : "items"}):
                <span className="font-bold"> ${subtotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Right side - Order Summary */}
          {cartItems.length > 0 && (
            <div className="lg:w-1/3">
              <Coupon onApplyCoupon={handleApplyCoupon} />
              <div className="mt-4">
                <OrderSummary 
                  itemsCount={itemsCount} 
                  subtotal={subtotal} 
                  discount={discount} 
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
