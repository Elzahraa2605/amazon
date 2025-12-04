import { Link } from "react-router-dom";

const OrderSummary = ({ itemsCount, subtotal, discount = 0 }) => {
  const shipping = subtotal > 0 ? 0 : 0; // Free shipping for demo
  const total = subtotal - discount + shipping;

  return (
    <div className="bg-white p-4 rounded-md shadow-sm">
      <h3 className="text-lg font-medium mb-4">Order Summary</h3>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>
            Subtotal ({itemsCount} {itemsCount === 1 ? "item" : "items"}):
          </span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-green-700">
            <span>Discount:</span>
            <span>-${discount.toFixed(2)}</span>
          </div>
        )}

        <div className="flex justify-between">
          <span>Shipping:</span>
          <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
        </div>

        <div className="border-t border-gray-200 my-2"></div>

        <div className="flex justify-between font-medium">
          <span>Order Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <button className="w-full bg-yellow-400 hover:bg-yellow-500 py-2 px-4 rounded-md text-sm font-medium text-gray-900 shadow-sm mt-4">
        Proceed to Checkout
      </button>

      <div className="flex items-center text-sm text-green-700 mt-4">
        <svg className="h-5 w-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
        Your order qualifies for FREE Shipping
      </div>

      <div className="mt-4 text-sm">
        <input type="checkbox" id="gift" className="mr-2" />
        <label htmlFor="gift">This order contains a gift</label>
      </div>

      <div className="mt-4 text-xs text-gray-500">
        <p>
          Need a business account?{" "}
          <Link to="/business" className="text-blue-600 hover:text-orange-500">
            Sign up for free
          </Link>
        </p>
      </div>
    </div>
  );
};

export default OrderSummary;
