import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  ChevronLeft,
  Star,
  ShoppingBag,
  Smartphone,
  Laptop,
  Camera,
  Watch,
  Speaker,
  Shirt,
  Home as HomeIcon,
  Dumbbell,
  Gamepad2,
  HeartPulse,
  BookOpen,
  Zap,
  Clock3,
  Truck,
  Shield,
  Percent,
  Gift,
  CreditCard,
  Tv2,
  Baby,
  Car,
  Music,
  Utensils,
  Wrench,
  Leaf,
  Plane,
  Banknote,
  Search,
  User,
  ShoppingCart,
  Menu,
  Heart,
  Bell,
  MapPin,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useProductStore } from "../store/productStore";

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { products, isLoading, fetchProducts } = useProductStore();

  // Fetch products on component mount
  useEffect(() => {
    fetchProducts(1, 12);
  }, [fetchProducts]);

  // Hero slider data
  const heroSlides = [
    {
      
      title: "Up to 50% off on Electronics",
      description: "Limited time offers on top brands",
    },
    {
      
      title: "New Year, New Deals",
      description: "Start fresh with amazing discounts",
    },
    {
      
      title: "Prime Members Exclusive",
      description: "Special deals only for Prime members",
    },
  ];

  // Auto-rotate slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Carousel */}
        <div className="relative mt-4 mb-6">
          <div className="relative h-64 md:h-96 overflow-hidden rounded-lg">
            <div
              className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
              style={{
                backgroundImage: `url(${heroSlides[currentSlide].image})`,
                opacity: 1,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                <div className="absolute bottom-8 left-8 text-white max-w-lg">
                  <h2 className="text-2xl md:text-4xl font-bold mb-2">
                    {heroSlides[currentSlide].title}
                  </h2>
                  <p className="text-lg md:text-xl mb-4">
                    {heroSlides[currentSlide].description}
                  </p>
                  <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-md text-sm">
                    Shop now
                  </button>
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={() =>
              setCurrentSlide(
                (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
              )
            }
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() =>
              setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
            }
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2.5 h-2.5 rounded-full ${
                  currentSlide === index ? "bg-white" : "bg-white/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Flash Deals */}
        <section className="mb-6 bg-white p-4 rounded-lg shadow-sm">
          <div className="flex justify-between items-center mb-4 border-b pb-2">
            <div className="flex items-center">
              <Zap className="text-red-500 w-5 h-5 mr-1" />
              <h2 className="text-lg font-bold text-gray-800">Products</h2>
          
            </div>
            <Link
              to="/products"
              className="text-blue-600 hover:underline text-sm flex items-center"
            >
              See all
              <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {isLoading ? (
              <div className="col-span-full flex justify-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
              </div>
            ) : products && products.length > 0 ? (
              products.slice(0, 6).map((product) => (
                <ProductCard
                  key={product.product_id}
                  product={{
                    product_id: product.product_id,
                    name: product.name,
                    base_price: product.base_price,
                   
                    rating: product.rating || 4.5,
                
                    freeShipping: true,
                  }}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-8 text-gray-500">
                No products available
              </div>
            )}
          </div>
        </section>

        {/* Recommended for You */}
        <section className="mb-6 bg-white p-4 rounded-lg shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Recommended for You
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {isLoading ? (
              <div className="col-span-full flex justify-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
              </div>
            ) : products && products.length > 0 ? (
              products
                .filter((product) => product.is_active === true)
                .slice(0, 6)
                .map((product) => (
                  <ProductCard
                    key={product.product_id}
                    product={{
                      product_id: product.product_id,
                      name: product.name,
                      base_price: product.base_price,
                      
                      rating: product.rating || 4.5,
                      
                      freeShipping: true,
                    }}
                  />
                ))
            ) : (
              <div className="col-span-full text-center py-8 text-gray-500">
                No products available
              </div>
            )}
          </div>
        </section>

        {/* Prime Banner */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white p-6 rounded-lg mb-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center mb-2">
                <span className="text-2xl font-bold">Prime</span>
              </div>
              <h3 className="text-xl font-bold mb-2">
                Fast, FREE Delivery on eligible items
              </h3>
              <p className="text-sm mb-4 max-w-md">
                Get FREE delivery on millions of items, exclusive deals, and
                more with Amazon Prime membership.
              </p>
              <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-2 px-6 rounded-md text-sm">
                Try Prime
              </button>
            </div>
            <div className="text-6xl">📦</div>
          </div>
        </div>

        {/* Payment Methods */}
        <section className="mb-6 bg-white p-4 rounded-lg shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Payment Methods
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="flex items-center space-x-2 space-x-reverse">
              <CreditCard className="w-5 h-5 text-gray-600" />
              <span className="text-sm text-gray-700">Credit Cards</span>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <Banknote className="w-5 h-5 text-gray-600" />
              <span className="text-sm text-gray-700">Cash on Delivery</span>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <Shield className="w-5 h-5 text-gray-600" />
              <span className="text-sm text-gray-700">Secure Payments</span>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <Truck className="w-5 h-5 text-gray-600" />
              <span className="text-sm text-gray-700">Fast Delivery</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
