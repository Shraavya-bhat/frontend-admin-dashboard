import { create } from "zustand";

import api from "@/services/api";

interface UserState {
  users: any[];
  loading: boolean;
  total: number;

// Caching products in Zustand helps
// avoid unnecessary API calls and
// improves performance/user experience.

  fetchUsers: (
    limit: number,
    skip: number
  ) => Promise<void>;
}

export const useUserStore = create<UserState>((set) => ({
  users: [],
  loading: false,
  total: 0,

  fetchUsers: async (limit, skip) => {
    try {
      set({ loading: true });

      const response = await api.get(
        `/users?limit=${limit}&skip=${skip}`
      );

      set({
        users: response.data.users,
        total: response.data.total,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });
    }
  },
}));