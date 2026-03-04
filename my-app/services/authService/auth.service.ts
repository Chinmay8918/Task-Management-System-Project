import api from "../api";

export const loginUser = (data: any) => api.post("/auth/login", data);

export const getCurrentUser = () => api.get("/auth/check");

export const logoutUser = () => api.post("/auth/logout");
