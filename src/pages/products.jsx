import { useEffect } from "react";
import useStore from "../store/stores";

function Products() {
  const { products, productsLoading, productsError, getProducts } = useStore();

  useEffect(() => {
    getProducts(); // called when user navigates to /products
  }, []);

  if (productsLoading) return <p className="p-6">Loading...</p>;
  if (productsError) return <p className="p-6 text-red-500">{productsError}</p>;

  return (
    <div className=" max-w-384 min-w-75 sm:p-6 p-2 mx-auto">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="border rounded-lg p-4 shadow-sm">
            <h2 className="font-semibold">{product.title}</h2>
            <p className="text-sm text-gray-500 mt-1">{product.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;