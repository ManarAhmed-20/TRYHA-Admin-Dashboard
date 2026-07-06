import apiClient from './axiosConfig';

export const getProducts = async () => {
  const response = await apiClient.get('/api/AdminManagement/products');
  return response.data;
};

export const getProductOverview = async () => {
  const response = await apiClient.get('/api/AdminManagement/products/overview');
  return response.data;
};
export const getProductById = async (id) => {
  const response = await apiClient.get(`/api/Products/${id}`);
  return response.data;
};
export const clearRecommendationIndex = () => apiClient.delete('/api/AdminManagement/recommendations/indexة');
export const reindexProducts = () => apiClient.post('/api/AdminManagement/recommendations/reindex-productsة');