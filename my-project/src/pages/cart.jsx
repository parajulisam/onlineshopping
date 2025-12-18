import { useCart } from "../Context/cartcontext";

export default function Cart() {
  const { cartItems, removeFromCart } = useCart();

  return (
    <div className="min-h-screen px-4 py-10 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">
      <div className="max-w-5xl p-6 mx-auto bg-white shadow-xl rounded-xl">
        <h1 className="mb-8 text-4xl font-extrabold text-center text-indigo-700">
          Your Cart 🛒
        </h1>

        {cartItems.length === 0 ? (
          <p className="text-lg text-center text-gray-500">
            Your cart is empty.
          </p>
        ) : (
          <div className="space-y-6">
            {cartItems.map((prod) => (
              <div
                key={prod.id}
                className="flex items-center gap-4 p-5 transition bg-white border border-gray-200 shadow rounded-xl hover:shadow-md"
              >
                <img
                  src={prod.thumbnail}
                  alt={prod.title}
                  className="object-cover w-24 h-24 border border-gray-200 rounded-lg"
                />
                <div className="flex-1 space-y-1">
                  <p className="text-lg font-semibold text-gray-800">
                    {prod.title}
                  </p>
                  <p className="font-medium text-blue-600">
                    Price: ${prod.price}
                  </p>
                  <p className="text-gray-600">Qty: {prod.quantity}</p>
                </div>
                <button
                  onClick={() => removeFromCart(prod.id)}
                  className="px-4 py-2 text-sm font-semibold text-white transition bg-red-600 rounded-lg shadow hover:bg-red-700"
                  type="button"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
