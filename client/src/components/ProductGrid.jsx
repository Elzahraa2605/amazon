import { useState } from "react";
import ProductCard from "./ProductCard";

const ProductGrid = () => {
  // Sample product data
  const [products] = useState([
    {
      id: 1,
      title:
        "Wireless Earbuds, Bluetooth 5.0 Headphones with 4 Mics, 35H Playtime",
      price: "$29.99",
      originalPrice: "$59.99",
      rating: 4.5,
      reviewCount: "12,345",
      image: "https://m.media-amazon.com/images/I/61+Uw5ly6FL._AC_UL320_.jpg",
      deal: "50% off deal",
      prime: true,
    },
    {
      id: 2,
      title: "Amazon Echo Dot (4th Gen) | Smart speaker with Alexa | Charcoal",
      price: "$39.99",
      originalPrice: "$49.99",
      rating: 4.7,
      reviewCount: "45,678",
      image: "https://m.media-amazon.com/images/I/71EXi9JnqIL._AC_UL320_.jpg",
      deal: "20% off",
      prime: true,
    },
    {
      id: 3,
      title:
        "Fire TV Stick 4K streaming device with Alexa Voice Remote (includes TV controls)",
      price: "$29.99",
      originalPrice: "$49.99",
      rating: 4.8,
      reviewCount: "89,123",
      image: "https://m.media-amazon.com/images/I/51Cv1wm+0qL._AC_UL320_.jpg",
      prime: true,
    },
    {
      id: 4,
      title:
        'All-new Kindle Paperwhite (8 GB) – Now with a 6.8" display and adjustable warm light',
      price: "$139.99",
      originalPrice: "$149.99",
      rating: 4.8,
      reviewCount: "67,890",
      image: "https://m.media-amazon.com/images/I/61XZQXFQeVL._AC_UL320_.jpg",
      prime: true,
    },
    {
      id: 5,
      title:
        "Apple AirPods Pro (2nd Generation) Wireless Earbuds, Up to 2X More Active Noise Cancelling",
      price: "$199.00",
      originalPrice: "$249.00",
      rating: 4.8,
      reviewCount: "123,456",
      image: "https://m.media-amazon.com/images/I/61SUj2aKoEL._AC_UL320_.jpg",
      deal: "20% off",
      prime: true,
    },
    {
      id: 6,
      title:
        "Sony WH-1000XM4 Wireless Premium Noise Canceling Overhead Headphones with Mic",
      price: "$348.00",
      originalPrice: "$399.99",
      rating: 4.8,
      reviewCount: "78,901",
      image: "https://m.media-amazon.com/images/I/71o8Q5XJS5L._AC_UL320_.jpg",
      prime: true,
    },
    {
      id: 7,
      title:
        "Logitech MX Master 3 Advanced Wireless Mouse, Ultrafast Scrolling, Ergonomic",
      price: "$99.99",
      originalPrice: "$129.99",
      rating: 4.8,
      reviewCount: "34,567",
      image: "https://m.media-amazon.com/images/I/61kLsokR5FL._AC_UL320_.jpg",
      prime: true,
    },
    {
      id: 8,
      title:
        "SAMSUNG 49-inch Odyssey G9 Gaming Monitor, 1000R Curved Screen, QLED",
      price: "$1,099.99",
      originalPrice: "$1,599.99",
      rating: 4.7,
      reviewCount: "12,345",
      image: "https://m.media-amazon.com/images/I/61SQz8S+fEL._AC_UL320_.jpg",
      deal: "31% off",
      prime: true,
    },
  ]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
