import { Link } from "react-router-dom";
import Product from "./product";

export default function Home() {
  return (
    <>
      <div className="min-h-screen text-gray-900 bg-gray-100">
        <main className="px-4 mx-auto mt-8 max-w-7xl">
          {/* <div className="overflow-hidden rounded-lg shadow-md">
            <img
              src="/abc.jpg"
              alt="AirPods Pro Banner"
              className="object-cover w-full"
            />
          </div> */}
          <Product />
        </main>
      </div>
    </>
  );
}
