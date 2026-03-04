import api from "../api";

export const userDeatils = () => api.get("/users/user-dashboard-details");

export const userTaskDeatils = () => api.get("/users/all-task-details");

// export const changeStatus = () => api.patch("/tasks/change-status");
export const changeStatus = (taskId: string, status: string) => {
  return api.patch("/tasks/change-status", {
    id: taskId,
    status,
  });
};

export const userDepartmentDetails = () => api.get("/users/department-details");
export const userTeamDetails = () => api.get("/users/team-details");
export const userDetails = () => api.get("/users/profile");
