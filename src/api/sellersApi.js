import apiClient from './axiosConfig';

export const getSellers = async () => {
  const response = await apiClient.get('/api/AdminManagement/sellers');
  return response.data;
};

export const getSellerOverview = async () => {
  const response = await apiClient.get('/api/AdminManagement/sellers/overview');
  return response.data;
};
export const blockSeller = (data) => apiClient.put("/api/AdminManagement/sellers/block", data);