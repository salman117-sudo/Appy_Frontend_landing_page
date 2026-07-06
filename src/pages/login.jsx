import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { z } from "zod";
import useStore from "../store/userStore";

const loginSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })
    .min(3, "Email must be at least 3 characters")
    .max(255, "Email must not exceed 255 characters")
    .email("Please enter a valid email address"),

  password: z
    .string({ required_error: "Password is required" })
    .min(4, "Password must be at least 4 characters")
    .max(64, "Password must not exceed 64 characters"),
});

function Login() {
  const navigate = useNavigate();
  const { login } = useStore();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    setErrors({});
    setServerError("");

    const parsed = loginSchema.safeParse(formData);

    if (!parsed.success) {
      const mapped = {};

      parsed.error.issues.forEach(({ path, message }) => {
        mapped[path[0]] = message;
      });

      setErrors(mapped);
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:3000/api/user/login",
        {
          email: formData.email,
          password: formData.password,
        },
        {
          withCredentials: true,
        }
      );

      login(response.data.user);

      navigate("/");
    } catch (error) {
      setServerError(
        error.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border p-8">
        <h1 className="text-center text-3xl font-bold text-blue-600 mb-8">
          Appy
        </h1>

        <h2 className="text-2xl font-bold mb-1">Welcome back</h2>

        <p className="text-gray-500 text-sm mb-6">
          Sign in to your account
        </p>

        {serverError && (
          <div className="border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3 mb-4">
            {serverError}
          </div>
        )}

        <form onSubmit={handleLogin} noValidate>
          <div className="mb-4">
            <label className="block mb-1 text-sm font-medium">
              Email address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className={`w-full h-10 px-3 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400 ${
                errors.email ? "border-red-400" : "border-gray-300"
              }`}
            />

            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          <div className="mb-4">
            <label className="block mb-1 text-sm font-medium">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Your password"
              className={`w-full h-10 px-3 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400 ${
                errors.password ? "border-red-400" : "border-gray-300"
              }`}
            />

            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold mt-3 disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-gray-600">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-semibold">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;