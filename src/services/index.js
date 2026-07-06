const BASE_URL = "https://jsonplaceholder.typicode.com"; // replace with your API

export const fetchProducts = async () => {
  const res = await fetch(`${BASE_URL}/posts`); // replace /posts with your endpoint
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
};