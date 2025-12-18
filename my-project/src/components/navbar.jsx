import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/authcontext";
import { useCart } from "../Context/cartcontext";
import { toast } from "react-toastify";

export default function Navbar() {
  const { cartItems } = useCart();
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  const handleSearch = () => {
    if (searchText.trim()) {
      navigate(`/?search=${encodeURIComponent(searchText)}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
    toast.success("logout sucess");
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-indigo-700 shadow-md">
      <div className="flex flex-wrap items-center justify-between px-6 py-4 mx-auto max-w-7xl">
        <h1 className="text-3xl font-extrabold text-white">🛒 ECOMMERCE</h1>

        <nav className="flex flex-wrap items-center gap-6">
          <Link to="/" className="font-medium text-white hover:text-indigo-300">
            Home
          </Link>
          <Link
            to="/contacts"
            className="font-medium text-white hover:text-indigo-300"
          >
            Contacts
          </Link>
          <Link
            to="/new-arrivals"
            className="font-medium text-white hover:text-indigo-300"
          >
            New Arrivals
          </Link>
          <Link
            to="/contact-us"
            className="font-medium text-white hover:text-indigo-300"
          >
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          {!user ? (
            <>
              <Link
                to="/signup"
                className="px-4 py-2 font-semibold text-white bg-indigo-500 rounded hover:bg-indigo-600"
              >
                Signup
              </Link>
              <Link
                to="/login"
                className="px-4 py-2 font-semibold text-indigo-700 bg-white rounded hover:bg-gray-100"
              >
                Login
              </Link>
            </>
          ) : (
            <>
              <span className="text-white">{`Hello, ${user.firstName}`}</span>
              <button
                className="font-semibold text-white transition hover:text-red-300"
                onClick={handleLogout}
              >
                Logout
              </button>
              <Link
                to="/cart"
                className="relative inline-flex items-center font-medium text-white hover:text-indigo-300"
              >
                Cart 🛒
                {cartCount > 0 && (
                  <span className="inline-flex items-center justify-center px-2 py-1 ml-1 text-xs font-bold leading-none text-white bg-red-600 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
            </>
          )}

          <div className="flex items-center gap-2 p-2 bg-white border border-gray-300 rounded-md shadow-md">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search an item"
              className="px-3 py-2 text-sm border-none rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={handleSearch}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
            >
              Search 🔍
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
