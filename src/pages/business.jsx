
import { useState } from "react";
import CheckoutModal from "../components/checkout/checkoutModel.jsx";
import useStore from "../store/userStore.js";

const PRODUCTS = [
    {
        id:          1,
        name:        "React T-shirt",
        description: "Show your love for React with this comfy tee.",
        price:       2000,
        image:       "https://png.pngtree.com/png-vector/20240426/ourmid/pngtree-red-t-shirt-png-image_12322366.png",
        badge:       null,
        features:    ["100% Cotton", "Unisex Fit", "Available in all sizes"],
    },
    {
        id:          2,
        name:        "Node.js Hoodie",
        description: "Stay warm while you code in style.",
        price:       3500,
        image:       "https://www.teez.in/cdn/shop/products/Nodejs-Hoodie-3_49e507e1-2f75-4d62-8fcb-9fb6e8965cdf_large.jpg?v=1574747672",
        badge:       "Popular",
        features:    ["Fleece Inner", "Kangaroo Pocket", "Ribbed Cuffs"],
    },
    {
        id:          3,
        name:        "Full Stack Mug",
        description: "Your morning coffee deserves a dev mug.",
        price:       1500,
        image:       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkzXAP3XbhLMsadi2mJbfJBI09m-wIS9Bscg&s",
        badge:       null,
        features:    ["11oz Ceramic", "Dishwasher Safe", "Microwave Safe"],
    },
    {
        id:          4,
        name:        "MERN Stack Book",
        description: "Master the full MERN stack from scratch.",
        price:       5000,
        image:       "https://i0.wp.com/datebookstore.com/wp-content/uploads/2018/11/false-cover.jpg?fit=1000%2C769&ssl=1",
        badge:       "Best Value",
        features:    ["500+ Pages", "Project-Based", "Beginner Friendly"],
    },
    {
        id:          5,
        name:        "Laravel Bag",
        description: "Carry your gear in this developer backpack.",
        price:       15000,
        image:       "https://files.selar.co/product-images/2024/products/gdg-ibadan1/dev-backpack-selar.co-66ec3add31b7b.jpeg",
        badge:       null,
        features:    ["Laptop Compartment", "USB Charging Port", "Water Resistant"],
    },
    {
        id:          6,
        name:        "Android Dev Bag",
        description: "The perfect bag for Android developers on the go.",
        price:       7500,
        image:       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU9HjG9te4nOHzCSa2BUbS3QwXqPBTejFYQQ&s",
        badge:       null,
        features:    ["Padded Straps", "Multiple Pockets", "Durable Material"],
    },
];

const formatPrice = (cents) => `$${(cents / 100).toFixed(2)}`;

const Business = () => {
    const { userData } = useStore();
    const [selectedProduct, setSelectedProduct] = useState(null);

    return (
        <div className="max-w-360 min-w-75 mx-auto px-4 py-12 sm:px-6 md:px-12 lg:px-20">

            {/* Header */}
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-3">Business Store</h1>
                <p className="text-gray-500 text-lg">Quality developer merch and resources</p>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {PRODUCTS.map((product) => (
                    <div
                        key={product.id}
                        className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col transition hover:shadow-xl border border-gray-100"
                    >
                        {/* Image */}
                        <div className="relative w-full h-48 bg-gray-50">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-contain p-4"
                                onError={(e) => { e.target.src = "/products/placeholder.png"; }}
                            />
                            {product.badge && (
                                <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                                    {product.badge}
                                </span>
                            )}
                        </div>

                        {/* Body */}
                        <div className="p-6 flex flex-col flex-1">
                            <h3 className="text-xl font-bold text-gray-800 mb-1">{product.name}</h3>
                            <p className="text-gray-400 text-sm mb-4">{product.description}</p>

                            {/* Features */}
                            <ul className="space-y-2 mb-6 flex-1">
                                {product.features.map((f) => (
                                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                                        <svg
                                            className="w-4 h-4 text-green-500 shrink-0"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2.5}
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            {/* Price + Button */}
                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-2xl font-bold text-gray-900">
                                    {formatPrice(product.price)}
                                </span>
                                <button
                                    onClick={() => setSelectedProduct(product)}
                                    disabled={!userData}
                                    className="bg-blue-600 text-white px-5 py-2 rounded-xl font-medium text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition hover:bg-blue-700"
                                >
                                    Buy Now
                                </button>
                            </div>

                            {!userData && (
                                <p className="text-xs text-red-400 mt-2 text-center">
                                    Login to purchase
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Checkout Modal */}
            {selectedProduct && (
                <CheckoutModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}
        </div>
    );
};

export default Business;