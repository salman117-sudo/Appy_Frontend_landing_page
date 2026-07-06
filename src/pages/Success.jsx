import { useNavigate } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-green-100">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center">
        <h1 className="text-3xl font-bold text-green-700">✅ Payment Successful!</h1>
        <p className="mt-4 text-gray-600">Thank you! Your payment was completed.</p>

        <button
          onClick={() => navigate("/business")}
          className="mt-6 px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
        >
          ← Back to Store
        </button>
      </div>
    </div>
  );
}