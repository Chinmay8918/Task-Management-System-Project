import api from "../api";

// ===============================
// CREATE
// POST /api/departments/create
// ===============================
export const createDepartment = (data: any) =>
  api.post("/departments/create", data);

// ===============================
// GET ALL
// GET /api/departments/getall
// ===============================
export const getAllDepartments = () => api.get("/departments/getall");

// ===============================
// GET BY ID
// GET /api/departments/:id
// ===============================
export const getDepartmentById = (id: string) => api.get(`/departments/${id}`);

// ===============================
// UPDATE
// PUT /api/departments/:id
// ===============================
export const updateDepartment = (id: string, data: any) =>
  api.put(`/departments/${id}`, data);

// ===============================
// DELETE
// DELETE /api/departments/:id
// ===============================
export const deleteDepartment = (id: string) =>
  api.delete(`/departments/${id}`);
