import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import { useCart } from "../Context/cartcontext";
import { toast } from "react-toastify";

export default function ProductDetail() {
  const { id } = useParams();
  const [products, setProducts] = useState(null);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(products);
    toast.success("Added To Cart");
  };

  useEffect(() => {
    api
      .get(`products/${id}`)
      .then((res) => res.data)
      .then((data) => setProducts(data))
      .catch((error) => console.error("Error fetching products:", error));
  }, [id]);

  if (!products)
    return (
      <p className="mt-20 text-lg text-center text-gray-700">Loading...</p>
    );

  return (
    <div className="min-h-screen px-4 py-10 bg-gradient-to-br from-indigo-100 via-white to-indigo-200">
      <div className="max-w-5xl p-8 mx-auto bg-white shadow-xl rounded-2xl">
        <h1 className="mb-8 text-4xl font-extrabold text-center text-indigo-700">
          Product Details
        </h1>

        <div className="flex flex-col items-start gap-10 md:flex-row">
          {/* Left: Product Image */}
          <div className="w-full md:w-1/2">
            <img
              src={products.thumbnail}
              alt={products.title}
              className="w-full h-auto shadow-lg rounded-xl"
            />
          </div>

          {/* Right: Product Info */}
          <div className="w-full space-y-5 md:w-1/2">
            <h2 className="text-3xl font-bold text-gray-900">
              {products.title}
            </h2>
            <p className="text-2xl font-bold text-indigo-600">
              ${products.price}
            </p>
            <p className="text-lg leading-relaxed text-gray-700">
              {products.description}
            </p>

            {/* Add to Cart Button */}
            <button
              // onClick={() => addToCart(products)}
              onClick={handleAddToCart}
              className="px-6 py-3 text-lg font-semibold text-white transition-all duration-300 bg-indigo-600 rounded-lg shadow-lg hover:bg-indigo-700 hover:scale-105"
            >
              Add to Cart 🛒
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
