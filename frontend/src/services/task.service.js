import api from './api';

const getAllTasks = () => api.get('/tasks');
const getTaskById = (id) => api.get(`/tasks/${id}`);
const createTask = (data) => api.post('/tasks', data);
const updateTask = (id, data) => api.put(`/tasks/${id}`, data);
const deleteTask = (id) => api.delete(`/tasks/${id}`);
const changeTaskStatus = (id, status) => api.patch(`/tasks/${id}/status?status=${status}`);
const getDashboardStats = () => api.get('/tasks/stats');

const taskService = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  changeTaskStatus,
  getDashboardStats,
};

export default taskService;
