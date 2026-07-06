import apiClient from './axiosConfig';

export const loginAdmin = async (email, password) => {
  try {
    const response = await apiClient.post('/api/Account/login', {
      email,
      password
    });
    return response.data; 
  } catch (error) {
    throw error;
  }
};