import axios from "axios";

// Create one central Axios instance
// The backend URL is read from the Vite environment variable
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export default api;
