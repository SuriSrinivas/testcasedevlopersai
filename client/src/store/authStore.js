import { create } from "zustand";
import { getCurrentUser, login, signup } from "../api/authApi";

const initialToken = localStorage.getItem("token");

export const useAuthStore = create((set) => ({
  token: initialToken,
  user: null,
  isLoading: Boolean(initialToken),
  error: null,

  bootstrap: async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      set({ isLoading: false });
      return;
    }

    try {
      const { data } = await getCurrentUser();
      set({ user: data.user, token, isLoading: false, error: null });
    } catch {
      localStorage.removeItem("token");
      set({ user: null, token: null, isLoading: false });
    }
  },

  signup: async (payload) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await signup(payload);
      localStorage.setItem("token", data.token);
      set({ user: data.user, token: data.token, isLoading: false });
      return data;
    } catch (error) {
      const message = error.response?.data?.message || "Signup failed";
      set({ error: message, isLoading: false });
      throw new Error(message);
    }
  },

  login: async (payload) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await login(payload);
      localStorage.setItem("token", data.token);
      set({ user: data.user, token: data.token, isLoading: false });
      return data;
    } catch (error) {
      const message = error.response?.data?.message || "Login failed";
      set({ error: message, isLoading: false });
      throw new Error(message);
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ token: null, user: null, error: null });
  }
}));
