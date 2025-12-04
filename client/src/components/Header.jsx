import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import FavoritesButton from "./FavoritesButton";
import { useAuthStore } from "../store/authStore";
import { useCartStore } from "../store/cartStore";
import { useProductStore } from "../store/productStore";
import { useCategoryStore } from "../store/categoryStore";


import {
  FaSearch,
  FaMapMarkerAlt,
  FaShoppingCart,
  FaChevronDown,
  FaChevronUp,
  FaUser,
  FaChevronRight,
  FaChevronLeft,
  FaSignOutAlt,
} from "react-icons/fa";
import { BsList } from "react-icons/bs";
import {
  Smartphone,
  Shirt,
  Home as HomeIcon,
  HeartPulse,
  Dumbbell,
  Gamepad2,
  ShoppingBag,
  BookOpen,
  Laptop,
  Camera,
  Watch,
  Speaker,
  Tv2,
  Baby,
  Car,
  Music,
  Utensils,
  Wrench,
  Leaf,
  Plane,
} from "lucide-react";

const Header = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { cartItems } = useCartStore();
  const { fetchProductsByCategory, fetchProductsBySubcategoryEndpoint, fetchProductsBySubSubcategory } = useProductStore();
  const { categories: apiCategories, fetchCategories } = useCategoryStore();
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const [showOrdersDropdown, setShowOrdersDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(null);
  const categoriesRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setShowAccountDropdown(false);
  };

  const handleCategoryClick = async (category) => {
    try {
      // Fetch products for this category (by id)
      if (category?.cat_id) await fetchProductsByCategory(category.cat_id, 1, 12);
      // Navigate to products page using category slug
      const slug = category?.slug || (category?.name ? category.name.toLowerCase().replace(/\s+/g, '-') : '');
      navigate(`/products?category=${slug}`);
      setShowCategoryDropdown(null);
    } catch (error) {
      console.error('Failed to fetch products by category:', error);
    }
  };

  const handleSubcategoryClick = async (categoryName, sub) => {
    try {
      // sub is an object with { name, slug, id }
      const subSlug = sub.slug || (sub.name ? sub.name.toLowerCase().replace(/\s+/g, '-') : '');
      if (subSlug) {
        // Fetch products by subcategory using dedicated endpoint
        await fetchProductsBySubcategoryEndpoint(subSlug, 1, 12);
        navigate(`/products?category=${categoryName}&subcategory=${subSlug}`);
      }
      setShowCategoryDropdown(null);
    } catch (error) {
      console.error('Failed to fetch products by subcategory:', error);
    }
  };
  
  const handleSubSubClick = async (categoryName, parentSub, subsub) => {
    try {
      const subSlug = parentSub.slug || (parentSub.name ? parentSub.name.toLowerCase().replace(/\s+/g, '-') : '');
      const subsubSlug = subsub.slug || (subsub.name ? subsub.name.toLowerCase().replace(/\s+/g, '-') : '');
      if (subsubSlug) {
        // Fetch products by sub-subcategory slug
        await fetchProductsBySubSubcategory(subsubSlug, 1, 12);
        navigate(`/products?category=${categoryName}&subcategory=${subSlug}&subsub=${subsubSlug}`);
      }
      setShowCategoryDropdown(null);
    } catch (error) {
      console.error('Failed to fetch products by sub-subcategory:', error);
    }
  };

  // If API categories are present, map them to the shape the UI expects.
  useEffect(() => {
    fetchCategories().catch((err) => console.error('Failed to load categories', err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getIconForCategory = (name) => {
    if (!name) return <ShoppingBag className="w-4 h-4" />;
    const lc = name.toLowerCase();
    if (lc.includes('elect')) return <Smartphone className="w-4 h-4" />;
    if (lc.includes('fashion')) return <Shirt className="w-4 h-4" />;
    if (lc.includes('home')) return <HomeIcon className="w-4 h-4" />;
    if (lc.includes('beauty')) return <HeartPulse className="w-4 h-4" />;
    if (lc.includes('sport')) return <Dumbbell className="w-4 h-4" />;
    if (lc.includes('toy')) return <Gamepad2 className="w-4 h-4" />;
    if (lc.includes('grocery')) return <ShoppingBag className="w-4 h-4" />;
    if (lc.includes('book')) return <BookOpen className="w-4 h-4" />;
    return <ShoppingBag className="w-4 h-4" />;
  };

  const categories = (apiCategories || []).map((c) => ({
    name: c.name,
    cat_id: c.cat_id,
    icon: getIconForCategory(c.name),
    slug: c.slug,
    link: `/${c.slug || c.name.toLowerCase().replace(/\s+/g, '-')}`,
    subcategories: (c.children || []).map((s) => ({ 
      name: s.name, 
      slug: s.slug, 
      id: s.sub_cat_id,
      types: (s.types || []).map((t) => ({ name: t.name, slug: t.slug, id: t.sub_sub_cat_id }))
    }))
  }));



  return (
    <>
      <style>{`
        .category-dropdown {
          position: fixed !important;
          transform: none !important;
        }
        .category-nav-container {
          position: relative;
        }
      `}</style>
      <header className="bg-[#131921] text-white">
        <div className="flex items-center p-2">
          {/* Logo */}
          <div className="flex items-center">
            <div className="p-2 hover:border border-white cursor-pointer">
              <BsList className="h-6 w-6" />
            </div>
            <Link to="/" className="mx-2 p-2">
              <img
                src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
                alt="Amazon Logo"
                className="h-8 object-contain"
              />
            </Link>
          </div>

          {/* Delivery Location */}
          <div className="hidden md:flex items-center p-2 hover:border border-white cursor-pointer">
            <FaMapMarkerAlt className="h-5 w-5" />
            <div className="ml-1">
              <div className="text-xs text-gray-300">Deliver to</div>
              <div className="text-sm font-bold">Egypt</div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex flex-1 mx-2">
            <select className="h-10 bg-gray-100 text-black text-sm px-2 border-r border-gray-300 rounded-l-md">
              <option>All</option>
              <option>Electronics</option>
              <option>Home</option>
              <option>Fashion</option>
            </select>
            <input
              type="text"
              className="flex-1 h-10 px-3 text-black bg-white focus:outline-none"
              placeholder="Search Amazon"
            />
            <button className="bg-[#febd69] hover:bg-[#f3a847] h-10 w-12 flex items-center justify-center rounded-r-md">
              <FaSearch className="h-5 w-5 text-gray-800" />
            </button>
          </div>

          {/* Right Side Navigation */}
          <div className="flex items-center space-x-2">
            {/* Favorites */}
            <FavoritesButton />

            {/* Account & Lists Dropdown */}
            <div
              className="relative p-2 hover:border border-white cursor-pointer"
              onMouseEnter={() => setShowAccountDropdown(true)}
              onMouseLeave={() => setShowAccountDropdown(false)}
            >
              <div className="flex items-center">
                <div>
                  <div className="text-xs">{user ? `Hello, ${user.fname}` : "Hello, sign in"}</div>
                  <div className="text-sm font-bold flex items-center">
                    {user ? "Account" : "Account & Lists"}
                    {showAccountDropdown ? (
                      <FaChevronUp className="ml-1" />
                    ) : (
                      <FaChevronDown className="ml-1" />
                    )}
                  </div>
                </div>
              </div>

              {/* Account Dropdown */}
              {showAccountDropdown && (
                <div className="absolute right-0 mt-1 w-80 bg-white text-black rounded-sm shadow-lg z-50">
                  <div className="p-4">
                    {user ? (
                      <>
                        <div className="mb-4 border-b pb-4">
                          <p className="font-bold text-sm">{user.fname} {user.lname}</p>
                          <p className="text-xs text-gray-600">{user.email}</p>
                        </div>
                        <button
                          onClick={handleLogout}
                          className="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-black text-sm font-medium py-1 px-3 rounded-md border border-[#FCD200] shadow-sm flex items-center justify-center gap-2"
                        >
                          <FaSignOutAlt className="h-4 w-4" />
                          Sign Out
                        </button>
                        <div className="border-t border-gray-200 pt-2 mt-2">
                          <h3 className="font-bold text-sm mb-2">Your Account</h3>
                          <ul className="text-sm">
                            <li className="py-1 hover:text-orange-500 cursor-pointer">Your Orders</li>
                            <li className="py-1 hover:text-orange-500 cursor-pointer">Your Lists</li>
                            <li className="py-1 hover:text-orange-500 cursor-pointer">Your Account</li>
                          </ul>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="mb-4">
                          <Link to="/login" className="w-full">
                            <button className="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-black text-sm font-medium py-1 px-3 rounded-md border border-[#FCD200] shadow-sm">
                              Sign in
                            </button>
                          </Link>
                          <div className="text-xs mt-2">
                            New customer?{" "}
                            <Link
                              to="/register"
                              className="text-blue-600 hover:underline"
                            >
                              Start here.
                            </Link>
                          </div>
                        </div>
                        <div className="border-t border-gray-200 pt-2">
                          <h3 className="font-bold text-sm mb-2">Your Lists</h3>
                          <ul className="text-sm">
                            <li className="py-1 hover:text-orange-500 cursor-pointer">
                              Create a Wish List
                            </li>
                            <li className="py-1 hover:text-orange-500 cursor-pointer">
                              Wish from Any Website
                            </li>
                            <li className="py-1 hover:text-orange-500 cursor-pointer">
                              Baby Wishlist
                            </li>
                            <li className="py-1 hover:text-orange-500 cursor-pointer">
                              Discover Your Style
                            </li>
                            <li className="py-1 hover:text-orange-500 cursor-pointer">
                              Explore Showroom
                            </li>
                          </ul>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Orders */}
            <div
              className="p-2 hover:border border-white cursor-pointer relative"
              onMouseEnter={() => setShowOrdersDropdown(true)}
              onMouseLeave={() => setShowOrdersDropdown(false)}
            >
              <div>
                <div className="text-xs">Returns</div>
                <div className="text-sm font-bold">& Orders</div>
              </div>

              {/* Orders Dropdown */}
              {showOrdersDropdown && (
                <div className="absolute right-0 mt-1 w-80 bg-white text-black rounded-sm shadow-lg z-50 p-4">
                  {user ? (
                    <>
                      <p className="text-sm font-bold mb-2">Your Orders</p>
                      <ul className="text-sm">
                        <li className="py-1 hover:text-orange-500 cursor-pointer">Your Orders</li>
                        <li className="py-1 hover:text-orange-500 cursor-pointer">Returns</li>
                        <li className="py-1 hover:text-orange-500 cursor-pointer">Manage Subscriptions</li>
                      </ul>
                    </>
                  ) : (
                    <>
                      <p className="text-sm">Sign in to see your orders</p>
                      <Link to="/login">
                        <button className="mt-2 bg-[#FFD814] hover:bg-[#F7CA00] text-black text-sm font-medium py-1 px-3 rounded-md border border-[#FCD200] shadow-sm">
                          Sign in
                        </button>
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Cart */}
            <Link
              to="/cart"
              className="flex items-center p-2 hover:border border-white cursor-pointer"
            >
              <div className="relative">
                <FaShoppingCart className="h-8 w-8" />
                <span className="absolute -top-1 -right-1 bg-[#f08804] text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              </div>
              <span className="font-bold ml-1">Cart</span>
            </Link>
          </div>
        </div>

        {/* Categories Navigation */}
        <div className="bg-[#232f3e] text-sm p-2 flex items-center">
          {/* Left Scroll Button */}

          {/* Categories Container */}
          <div
            ref={categoriesRef}
            className="flex items-center space-x-4 overflow-x-auto scrollbar-hide flex-1 category-nav-container"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {categories.map((category, index) => (
              <div
                key={index}
                className="relative cursor-pointer hover:border border-white p-1 whitespace-nowrap flex-shrink-0"
                onMouseEnter={() => setShowCategoryDropdown(index)}
                onMouseLeave={() => setShowCategoryDropdown(null)}
              >
                <div className="flex items-center">
                  {category.icon}
                  <span className="ml-1">{category.name}</span>
                </div>

                {/* Category Dropdown */}
                {showCategoryDropdown === index && (
                  <div
                    className="fixed left-0 right-0 bg-white shadow-2xl z-50 border-t-2 border-[#ff9900]"
                    style={{
                      top: `${
                        document
                          .querySelector(".category-nav-container")
                          .getBoundingClientRect().bottom + window.scrollY
                      }px`,
                    }}
                    onMouseEnter={() => setShowCategoryDropdown(index)}
                    onMouseLeave={() => setShowCategoryDropdown(null)}
                  >
                    <div className="max-w-7xl mx-auto p-6">
                      <div className="flex">
                        {/* Large Image on Left */}
                        <div className="w-1/4 pr-6">
                          <div className="relative h-full">
                            <img
                              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
                              alt={category.name}
                              className="w-full h-full object-cover rounded"
                            />
                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                              <h3 className="font-bold text-lg">
                                New Arrivals
                              </h3>
                              <p className="text-sm">
                                Shop the latest {category.name} collection
                              </p>
                                    <button 
                                onClick={() => handleCategoryClick(category)}
                                className="mt-2 text-sm font-medium text-white hover:underline"
                              >
                                Shop Now →
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Categories Grid on Right */}
                        <div className="w-3/4 pl-6">
                          <div className="grid grid-cols-4 gap-6">
                            {/* Dynamic Subcategory Columns */}
                            {category.subcategories.slice(0, 4).map((subcategory, index) => {
                              const subName = typeof subcategory === 'string' ? subcategory : (subcategory.name || '');
                              const subSlug = (typeof subcategory === 'string' ? subcategory : (subcategory.slug || subName))
                                .toString()
                                .toLowerCase()
                                .replace(/\s+/g, '-');

                              return (
                                <div key={index} className="border-r pr-4 last:border-r-0">
                                  <h3 
                                    className="font-bold text-gray-800 text-base mb-3 border-b pb-2 cursor-pointer hover:text-[#c45500]"
                                    onClick={() => handleSubcategoryClick(category.name, subcategory)}
                                  >
                                    {subName}
                                  </h3>
                                  <div className="space-y-2">
                                    <button
                                      onClick={() => handleSubcategoryClick(category.name, subcategory)}
                                      className="text-sm text-gray-600 hover:text-[#c45500] hover:underline text-left"
                                    >
                                      View all products →
                                    </button>
                                    {/* Subcategory types (sub-subcategories) */}
                                    {subcategory.types && subcategory.types.length > 0 && (
                                      <div className="mt-3 pt-2 border-t border-gray-200">
                                        {subcategory.types.map((type) => (
                                          <button
                                            key={type.id}
                                            onClick={() => handleSubSubClick(category.name, subcategory, type)}
                                            className="block w-full text-sm text-gray-600 hover:text-[#c45500] hover:underline text-left py-1"
                                          >
                                            • {type.name}
                                          </button>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          {/* Show more subcategories if there are more than 4 */}
                          {category.subcategories.length > 4 && (
                            <div className="mt-6 pt-4 border-t">
                              <h3 className="font-bold text-gray-800 text-base mb-3">
                                More in {category.name}
                              </h3>
                              <div className="grid grid-cols-6 gap-4">
                                {category.subcategories.slice(4).map((subcat, i) => {
                                  const subName = typeof subcat === 'string' ? subcat : (subcat.name || '');
                                  return (
                                    <button
                                      key={i}
                                      onClick={() => handleSubcategoryClick(category.name, subcat)}
                                      className="text-sm text-gray-600 hover:text-[#c45500] hover:underline text-left"
                                    >
                                      {subName}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Scroll Button */}
        </div>
      </header>
    </>
  );
};

export default Header;
