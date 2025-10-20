import axios from 'axios';

const API_BASE_URL = 'http://localhost:9191/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


api.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem('authToken') || localStorage.getItem('token') || localStorage.getItem('accessToken');
      if (token) config.headers['Authorization'] = `Bearer ${token}`;
    } catch (e) {
      
    }
    return config;
  },
  (error) => Promise.reject(error)
);


export const adminAPI = {

  getHospitals: (status) => 
    api.get(`/admin/hospitals${status ? `?status=${status}` : ''}`),
  
  approveHospital: (id, approvedBy = 'admin') => 
    api.post(`/admin/hospitals/${id}/approve?approvedBy=${approvedBy}`),
  
  rejectHospital: (id, reason) => 
    api.post(`/admin/hospitals/${id}/reject`, { reason }),


  getRescuers: (status) => 
    api.get(`/admin/rescuers${status ? `?status=${status}` : ''}`),
  
  approveRescuer: (id, approvedBy = 'admin') => 
    api.post(`/admin/rescuers/${id}/approve?approvedBy=${approvedBy}`),
  
  rejectRescuer: (id, reason) => 
    api.post(`/admin/rescuers/${id}/reject`, { reason }),


  getStatistics: () => api.get('/admin/stats'),
};


export const publicAPI = {

  getAllHospitals: () => api.get('/public/hospitals'),
  getHospitalsWithAntivenom: () => api.get('/public/hospitals/with-antivenom'),
  searchHospitals: (query) => api.get(`/public/hospitals/search?query=${query}`),


  getAllRescuers: () => api.get('/public/rescuers'),
  getAvailableRescuers: () => api.get('/public/rescuers/available'),
  searchRescuers: (query) => api.get(`/public/rescuers/search?query=${query}`),
};


export const registerAPI = {
  registerHospital: (hospitalData) => api.post('/register/hospital', hospitalData),
  registerRescuer: (rescuerData) => api.post('/register/rescuer', rescuerData),
  checkHospitalStatus: (id) => api.get(`/register/hospital/${id}/status`),
  checkRescuerStatus: (id) => api.get(`/register/rescuer/${id}/status`),
};

export default api;