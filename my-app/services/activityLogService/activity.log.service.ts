import api from "../api";
export const getAllLogs = () => api.get("/activity/logs");
