import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/authcontext";
import { toast } from "react-toastify";

export default function Login() {
  const [username, setuserName] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/auth/login", {
        username,
        password,
      });
      console.log(response);
      login(response.data);
      // localStorage.setItem("user", JSON.stringify(response.data));
      //   localStorage.setItem("authToken", response.data.accessToken);
      navigate("/");
      toast.success("Sucessfully Login");
    } catch (error) {
      toast.error("Invalid predencials");
      setErrors("Invalid username");
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-sm p-8 bg-white rounded-lg shadow-md"
      >
        <h1 className="mb-6 text-2xl font-bold text-center text-gray-800">
          Login Form
        </h1>

        <input
          value={username}
          onChange={(e) => setuserName(e.target.value)}
          type="text"
          placeholder="Enter your username"
          className="w-full px-4 py-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Enter your password"
          className="w-full px-4 py-2 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          className="w-full px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          Login
        </button>
      </form>
    </div>
  );
}
