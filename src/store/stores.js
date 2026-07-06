import { create } from "zustand";
import { fetchProducts } from "../services";

const useStore = create((set) => ({
  // Products state
  products: [],
  productsLoading: false,
  productsError: null,

  // Fetch products action
  getProducts: async () => {
    set({ productsLoading: true, productsError: null });
    try {
      const data = await fetchProducts();
      set({ products: data, productsLoading: false });
    } catch (error) {
      set({ productsError: error.message, productsLoading: false });
    }
  },
}));

export default useStore;