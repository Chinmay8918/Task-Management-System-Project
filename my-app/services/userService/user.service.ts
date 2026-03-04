import api from "../api";

export const createUser = (data: any) => api.post("/users/create", data);

export const getAllUsers = () => api.get("/users/getall");

export const getUserById = (id: string) => api.get(`/users/${id}`);

export const updateUser = (id: string, data: any) =>
  api.put(`/users/${id}`, data);

export const deleteUser = (id: string) => api.delete(`/users/${id}`);

export const toggleUserStatus = (id: string) =>
  api.patch(`/users/status/${id}`);

//export const userDashboardDetails = () => api.get("/users/dashboard");
