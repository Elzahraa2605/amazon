import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useProductStore } from "../store/productStore";

const categoryNameToId = {
  Electronics: 1,
  Fashion: 2,
  "Home & Kitchen": 3,
  "Beauty & Personal Care": 4,
  "Sports & Outdoors": 5,
  "Toys & Games": 6,
  Grocery: 7,
};

const Products = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const category = searchParams.get("category");
  const subcategory = searchParams.get("subcategory");
  const subsub = searchParams.get("subsub");

  const { products, isLoading, fetchProducts, fetchProductsByCategory, fetchProductsByCategorySlug, fetchProductsBySubcategoryEndpoint, fetchProductsBySubSubcategory } = useProductStore();

  useEffect(() => {
    const load = async () => {
      // If a sub-subcategory is present, fetch by sub-subcategory first
      if (subsub) {
        await fetchProductsBySubSubcategory(subsub, 1, 12);
        return;
      }

      // If subcategory is present, fetch by subcategory
      if (subcategory) {
        await fetchProductsBySubcategoryEndpoint(subcategory, 1, 12);
        return;
      }

      // Otherwise, if category is present, fetch by category slug
      if (category) {
        await fetchProductsByCategorySlug(category, 1, 12);
        return;
      }

      // Default: fetch all products
      await fetchProducts(1, 12);
    };

    load();
  }, [category, subcategory, subsub, fetchProducts, fetchProductsByCategory, fetchProductsByCategorySlug, fetchProductsBySubcategoryEndpoint, fetchProductsBySubSubcategory]);

  const pageTitle = subsub
    ? subsub.charAt(0).toUpperCase() + subsub.slice(1).replace(/-/g, ' ')
    : (subcategory ? (subcategory.charAt(0).toUpperCase() + subcategory.slice(1).replace(/-/g, ' ')) : (category ? `${category}` : "All Products"));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">{pageTitle}</h1>

      {isLoading ? (
        <div className="flex justify-center items-center mt-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products && products.length > 0 ? (
            products.map((p) => <ProductCard key={p.product_id} product={p} />)
          ) : (
            <div className="col-span-full text-center text-gray-600">No products found.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default Products;
