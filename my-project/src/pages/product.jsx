import { useEffect, useState } from "react";
import { data, Link, useSearchParams } from "react-router-dom";
import { useCart } from "../Context/cartcontext";
import {
  getAllProduct,
  searchProducts,
  fetchCategories,
} from "../Product/productapi";
import api from "../api";
import { toast } from "react-toastify";

export default function Product() {
  const [currentPage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortOption, setSortOption] = useState();
  const Page = 12;

  // Fetch categories on load
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };
    loadCategories();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success("Added to the Cart");
  };

  // Fetch products based on search or category
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let data;
        if (searchQuery) {
          data = await searchProducts(searchQuery, Page, currentPage);
        } else if (selectedCategory) {
          const response = await api.get(
            `/products/category/${selectedCategory}`
          );
          data = response.data.products;
        } else {
          data = await getAllProduct(Page, currentPage);
        }
        let sortedProducts = [...data];
        if (sortOption === "price-asc") {
          sortedProducts.sort((a, b) => a.price - b.price);
        } else if (sortOption === "price-dsc") {
          sortedProducts.sort((a, b) => b.price - a.price);
        } else if (sortOption === "name-asc") {
          sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
        } else if (sortOption === "name-dsc") {
          sortedProducts.sort((a, b) => b.title.localeCompare(a.title));
        }
        setProducts(sortedProducts);
      } catch (error) {
        console.error("error fetching products", error);
      }
    };
    fetchProducts();
  }, [searchQuery, selectedCategory, currentPage, sortOption]);

  return (
    <div className="min-h-screen px-4 py-10 bg-gradient-to-br from-purple-100 via-indigo-100 to-blue-100">
      <h1 className="mb-10 text-4xl font-extrabold text-center text-indigo-700">
        ALL PRODUCTS
      </h1>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-3 p-4">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-4 py-2 text-sm font-semibold border rounded-full capitalize ${
            selectedCategory === null ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          All
        </button>
        {Array.isArray(categories) &&
          categories.map((cat) => {
            const categoryName =
              typeof cat === "string"
                ? cat
                : cat.name || cat.slug || JSON.stringify(cat);
            return (
              <button
                key={categoryName}
                onClick={() => setSelectedCategory(categoryName)}
                className={`px-4 py-2 text-sm font-semibold border rounded-full capitalize ${
                  selectedCategory === categoryName
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                {categoryName}
              </button>
            );
          })}
      </div>
      <div className="w-full max-w-xs">
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Sort by</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-dsc">Price: High to Low</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="name-dsc">Name: Z to A</option>
        </select>
      </div>
      <br />
      <br />

      {/* Product Grid */}
      <div className="grid gap-8 mx-auto sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-7xl">
        {products.map((prod) => (
          <div
            key={prod.id}
            className="transition duration-300 bg-white shadow-lg rounded-2xl hover:shadow-2xl"
          >
            <Link to={`/product/${prod.id}`}>
              <img
                src={prod.thumbnail}
                alt={prod.title}
                className="object-cover w-full h-48 rounded-t-2xl"
              />
              <div className="p-4 space-y-2">
                <h2 className="text-lg font-semibold text-gray-900">
                  {prod.title}
                </h2>
                <p className="font-bold text-blue-600 text-md">
                  Price: ${prod.price}
                </p>
                <p className="text-sm text-gray-600">
                  {prod.description.slice(0, 100)}...
                </p>
              </div>
            </Link>
            <button
              // onClick={() => addToCart(prod)}
              onClick={() => handleAddToCart(prod)}
              className="w-full px-4 py-2 font-medium text-white transition duration-300 bg-indigo-600 hover:bg-indigo-700 rounded-b-2xl"
            >
              Add To Cart 🛒
            </button>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center mt-4 space-x-4">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-50"
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span className="px-4 py-2 text-sm font-semibold text-gray-800 bg-gray-200 rounded">
          {currentPage}
        </span>
        <button
          onClick={() => setCurrentPage((prev) => prev + 1)}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700"
        >
          Next Page
        </button>
      </div>
      <div>
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <button>Next</button>
      </div>
    </div>
  );
}
