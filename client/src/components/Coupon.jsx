import { useState, useEffect } from "react";
import { useCouponStore } from "../store/couponStore";

const Coupon = ({ onApplyCoupon }) => {
  const [couponCode, setCouponCode] = useState("");
  const { appliedCoupon, isLoading, error, applyCoupon, removeCoupon, clearError } = useCouponStore();

  useEffect(() => {
    if (appliedCoupon) {
      onApplyCoupon(appliedCoupon.discount_percent);
    }
  }, [appliedCoupon, onApplyCoupon]);

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      return;
    }
    try {
      await applyCoupon(couponCode);
      setCouponCode("");
    } catch (err) {
      // Error is handled in the store
    }
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponCode("");
    onApplyCoupon(0);
  };

  return (
    <div className="mt-4 bg-white p-4 rounded-md shadow-sm">
      <h3 className="text-sm font-medium mb-2">Apply Coupon Code</h3>

      {appliedCoupon ? (
        <div className="flex items-center justify-between bg-green-50 p-3 rounded-md">
          <div className="flex items-center">
            <svg
              className="h-5 w-5 text-green-500 mr-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-sm text-green-700">
              {appliedCoupon.code} applied ({appliedCoupon.discount_percent}% off)
            </span>
          </div>
          <button
            onClick={handleRemoveCoupon}
            className="text-sm text-blue-600 hover:text-orange-500"
          >
            Remove
          </button>
        </div>
      ) : (
        <div className="flex">
          <div className="flex-1">
            <input
              type="text"
              value={couponCode}
              onChange={(e) => {
                setCouponCode(e.target.value);
                clearError();
              }}
              placeholder="Enter coupon code"
              className="w-full px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={handleApplyCoupon}
            disabled={isLoading}
            className="bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-400 text-gray-900 px-4 py-2 rounded-r-md text-sm font-medium transition-colors"
          >
            {isLoading ? "..." : "Apply"}
          </button>
        </div>
      )}

      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

      <p className="mt-2 text-xs text-gray-500">
        Coupons will be applied at checkout.
      </p>
    </div>
  );
};

export default Coupon;
