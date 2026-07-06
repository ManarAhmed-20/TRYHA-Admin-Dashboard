import { apiClient } from "../api/client";

export const getAdmins = () => apiClient.get("/api/AdminManagement/admins");
export const getAdminOverview = () => apiClient.get("/api/AdminManagement/admins/overview");

export const addAdmin = (data) => apiClient.post("/api/AdminManagement/admins/add", data);
export const getAdminById = (adminId) => apiClient.get(`/api/AdminManagement/admins/${adminId}`);

// export const blockAdmin = (data) => apiClient.put("/api/AdminManagement/admins/block", data);