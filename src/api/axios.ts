import axios from 'axios';

const api = axios.create({
  baseURL: 'https://localhost:7116/api',
});

export default api;
