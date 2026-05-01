import api from './api';

const getAllCategories = () => api.get('/categories');
const getCategoryById = (id) => api.get(`/categories/${id}`);
const createCategory = (data) => api.post('/categories', data);
const updateCategory = (id, data) => api.put(`/categories/${id}`, data);
const deleteCategory = (id) => api.delete(`/categories/${id}`);

const categoryService = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};

export default categoryService;
