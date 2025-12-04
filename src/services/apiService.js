import axios from "axios";
import authService from "./authService";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

// Create axios instance with default config
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor to attach auth token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = authService.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

const apiService = {
  getDestinations: async () => {
    const response = await axiosInstance.get("/destinations");
    return response.data;
  },

  searchDestinations: async (filters) => {
    const response = await axiosInstance.post("/destinations/search", filters);
    return response.data;
  },

  getDestinationById: async (id) => {
    const response = await axiosInstance.get(`/destinations/${id}`);
    return response.data;
  },

  createDestination: async (destination) => {
    const response = await axiosInstance.post("/destinations", destination);
    return response.data;
  },

  updateDestination: async (id, destination) => {
    const response = await axiosInstance.put(
      `/destinations/${id}`,
      destination
    );
    return response.data;
  },

  deleteDestination: async (id) => {
    await axiosInstance.delete(`/destinations/${id}`);
  },

  getFavorites: async () => {
    const response = await axiosInstance.get("/favorites");
    return response.data;
  },

  addFavorite: async (destinationId) => {
    await axiosInstance.post(`/favorites/${destinationId}`);
  },

  removeFavorite: async (destinationId) => {
    await axiosInstance.delete(`/favorites/${destinationId}`);
  },

  checkFavorite: async (destinationId) => {
    const response = await axiosInstance.get(
      `/favorites/check/${destinationId}`
    );
    return response.data;
  },

  getAttractionsByDestination: async (destinationId) => {
    const response = await axiosInstance.get(
      `/attractions/destination/${destinationId}`
    );
    return response.data;
  },
};

export default apiService;
