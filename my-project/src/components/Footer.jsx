import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="px-6 py-10 text-white bg-gray-800 md:px-16 lg:px-28">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        {/* About Us */}
        <div>
          <h2 className="mb-4 text-xl font-bold text-green-400">About Us</h2>
          <p className="text-gray-300">
            We are an online store web app dedicated to providing the best
            products and services to our customers.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="mb-4 text-xl font-bold text-green-400">Quick Links</h2>
          <ul className="space-y-2">
            <li>
              <a
                href="#"
                className="text-gray-300 transition hover:text-green-400"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-gray-300 transition hover:text-green-400"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-gray-300 transition hover:text-green-400"
              >
                Contact
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-gray-300 transition hover:text-green-400"
              >
                About
              </a>
            </li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h2 className="mb-4 text-xl font-bold text-green-400">Follow Us</h2>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-gray-300 transition hover:text-blue-500">
              <FaFacebook /> Facebook
            </li>
            <li className="flex items-center gap-3 text-gray-300 transition hover:text-pink-500">
              <FaInstagram /> Instagram
            </li>
            <li className="flex items-center gap-3 text-gray-300 transition hover:text-sky-400">
              <FaTwitter /> Twitter
            </li>
          </ul>
        </div>
      </div>

      {/* Optional bottom line */}
      <div className="pt-4 mt-10 text-sm text-center text-gray-500 border-t border-gray-700">
        © {new Date().getFullYear()} YourStore. All rights reserved.
      </div>
    </footer>
  );
}
