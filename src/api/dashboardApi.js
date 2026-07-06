import apiClient from './axiosConfig';

export const getDashboardOverview = async () => {
  try {
    const response = await apiClient.get('/api/AdminManagement/dashboard/overview');
    return response.data; 
  } catch (error) {
    console.error("Error fetching dashboard overview:", error);
    throw error;
  }
};