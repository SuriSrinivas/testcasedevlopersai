import api from "./axios";

export const signup = (payload) => api.post("/auth/signup", payload);
export const login = (payload) => api.post("/auth/login", payload);
export const getCurrentUser = () => api.get("/auth/me");
