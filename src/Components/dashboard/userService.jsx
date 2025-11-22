import axios from "axios";

const API_URL = "http://localhost:8090/api/users";

// Create axios instance
const axiosInstance = axios.create({
  baseURL: API_URL,
});

// Inject token before every request
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Export API methods
export const getUsers = () => axiosInstance.get("/");
export const getUserById = (id) => axiosInstance.get(`/${id}`);
export const createUser = (user) => axiosInstance.post("/", user);
export const updateUser = (id, user) => axiosInstance.put(`/${id}`, user);
export const deleteUser = (id) => axiosInstance.delete(`/${id}`);
