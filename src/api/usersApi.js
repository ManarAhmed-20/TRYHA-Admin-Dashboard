import apiClient from './axiosConfig';

export const getUsers = async (pageNumber = 1, pageSize = 20) => {
  const response = await apiClient.get(`/api/AdminManagement/users?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  return response.data;
};

export const getUserOverview = async () => {
  const response = await apiClient.get('/api/AdminManagement/users/overview'); 
  return response.data;
};
export const blockUser = (data) => apiClient.put("/api/AdminManagement/users/block", data);