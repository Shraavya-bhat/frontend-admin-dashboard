import { create } from "zustand";

import api from "@/services/api";

interface ProductStore {
  products: any[];

  total: number;

  loading: boolean;

// Caching products in Zustand helps
// avoid unnecessary API calls and
// improves performance/user experience.

  fetchProducts: (
    limit?: number,
    skip?: number
  ) => Promise<void>;
}

export const useProductStore =
  create<ProductStore>((set) => ({
    products: [],

    total: 0,

    loading: false,

    fetchProducts: async (
      limit = 10,
      skip = 0
    ) => {
      set({ loading: true });

      try {
        const response = await api.get(
          `/products?limit=${limit}&skip=${skip}`
        );

        set({
          products: response.data.products,
          total: response.data.total,
          loading: false,
        });
      } catch (error) {
        set({ loading: false });
      }
    },
  }));