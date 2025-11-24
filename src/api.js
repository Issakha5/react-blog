import axios from 'axios';

const PublicAPI = axios.create({
  baseURL: 'http://localhost:8000/',
});

export default PublicAPI;

// const API = axios.create({
//   baseURL: 'http://localhost:8000/api/',
// });

// API.interceptors.request.use(config => {
//   const token = localStorage.getItem('token');
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// API.defaults.baseURL_MEDIA = 'http://localhost:8000/';

// export default API;