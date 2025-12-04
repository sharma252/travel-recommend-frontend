import authService from "./authService";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

const apiService = {
  getHeaders: () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${authService.getToken()}`,
  }),

  getDestinations: async () => {
    const response = await fetch(`${API_BASE_URL}/destinations`, {
      headers: apiService.getHeaders(),
    });
    return response.json();
  },

  searchDestinations: async (filters) => {
    const response = await fetch(`${API_BASE_URL}/destinations/search`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(filters),
    });
    return response.json();
  },

  getDestinationById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/destinations/${id}`, {
      headers: apiService.getHeaders(),
    });
    return response.json();
  },

  createDestination: async (destination) => {
    const response = await fetch(`${API_BASE_URL}/destinations`, {
      method: "POST",
      headers: apiService.getHeaders(),
      body: JSON.stringify(destination),
    });
    return response.json();
  },

  updateDestination: async (id, destination) => {
    const response = await fetch(`${API_BASE_URL}/destinations/${id}`, {
      method: "PUT",
      headers: apiService.getHeaders(),
      body: JSON.stringify(destination),
    });
    return response.json();
  },

  deleteDestination: async (id) => {
    await fetch(`${API_BASE_URL}/destinations/${id}`, {
      method: "DELETE",
      headers: apiService.getHeaders(),
    });
  },

  getFavorites: async () => {
    const response = await fetch(`${API_BASE_URL}/favorites`, {
      headers: apiService.getHeaders(),
    });
    return response.json();
  },

  addFavorite: async (destinationId) => {
    await fetch(`${API_BASE_URL}/favorites/${destinationId}`, {
      method: "POST",
      headers: apiService.getHeaders(),
    });
  },

  removeFavorite: async (destinationId) => {
    await fetch(`${API_BASE_URL}/favorites/${destinationId}`, {
      method: "DELETE",
      headers: apiService.getHeaders(),
    });
  },

  checkFavorite: async (destinationId) => {
    const response = await fetch(
      `${API_BASE_URL}/favorites/check/${destinationId}`,
      {
        headers: apiService.getHeaders(),
      }
    );
    return response.json();
  },

  getAttractionsByDestination: async (destinationId) => {
    const response = await fetch(
      `${API_BASE_URL}/attractions/destination/${destinationId}`,
      {
        headers: apiService.getHeaders(),
      }
    );
    return response.json();
  },
};

export default apiService;
