
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { z } from "zod";

// ✅ Zod Schema
const signupSchema = z.object({
  name: z
    .string({ required_error: "Name is required" })
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must not exceed 50 characters"),

  email: z
    .string({ required_error: "Email is required" })
    .min(3, "Email must be at least 3 characters")
    .max(255, "Email must not exceed 255 characters")
    .email("Please enter a valid email address"),

  password: z
    .string({ required_error: "Password is required" })
    .min(6, "Password must be at least 6 characters")
    .max(64, "Password must not exceed 64 characters"),
});

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // ✅ Clear error for this field as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setErrors({});
    setServerError("");

    // ✅ Zod Validation
    const parsed = signupSchema.safeParse(formData);

    if (!parsed.success) {
      const mapped = {};
      parsed.error?.issues?.forEach(({ path, message }) => {
        if (path[0]) mapped[path[0]] = message;
      });
      setErrors(mapped);
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post("http://localhost:3000/api/user/signup", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      console.log(response.data);
      navigate("/login");
    } catch (error) {
      setServerError(error.response?.data?.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border p-8">
        <h1 className="text-center text-3xl font-bold text-blue-600 mb-8">Appy</h1>
        <h2 className="text-2xl font-bold mb-1">Create your account</h2>
        <p className="text-gray-500 text-sm mb-6">Join thousands of users today</p>

        {/* ✅ Server Error */}
        {serverError && (
          <div className="border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3 mb-4">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSignup} noValidate>

          <div className="mb-4">
            <label className="block mb-1 text-sm font-medium">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className={`w-full h-10 px-3 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400 transition ${
                errors.name ? "border-red-400" : "border-gray-300"
              }`}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          <div className="mb-4">
            <label className="block mb-1 text-sm font-medium">Email address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className={`w-full h-10 px-3 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400 transition ${
                errors.email ? "border-red-400" : "border-gray-300"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          <div className="mb-4">
            <label className="block mb-1 text-sm font-medium">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Min. 6 characters"
              className={`w-full h-10 px-3 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-400 transition ${
                errors.password ? "border-red-400" : "border-gray-300"
              }`}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold mt-3 text-sm disabled:opacity-60 disabled:cursor-not-allowed transition"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <p className="text-center mt-6 text-sm text-gray-600">
          Already have an account???????{" "}
          <Link to="/login" className="text-blue-600 font-semibold">Log in</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;