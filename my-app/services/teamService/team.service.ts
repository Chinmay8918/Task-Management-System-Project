import api from "../api";

// ===============================
// CREATE
// POST /api/teams/create
// ===============================
export const createTeam = (data: any) => api.post("/teams/create", data);

// ===============================
// GET ALL
// GET /api/teams/getall
// ===============================
export const getAllTeams = () => api.get("/teams/getall");

// ===============================
// GET BY ID
// GET /api/teams/:id
// ===============================
export const getTeamById = (id: string) => api.get(`/teams/${id}`);

// ===============================
// UPDATE
// PUT /api/teams/:id
// ===============================
export const updateTeam = (id: string, data: any) =>
  api.put(`/teams/${id}`, data);

// ===============================
// DELETE
// DELETE /api/teams/:id
// ===============================
export const deleteTeam = (id: string) => api.delete(`/teams/${id}`);
