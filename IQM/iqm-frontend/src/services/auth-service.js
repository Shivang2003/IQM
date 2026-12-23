import http from "./http.service";

const authService = {
  getCurrentUser: async () => {
    const response = await http.get("/auth/me");
    return response.data;
  },

  logout: async () => {
    const response = await http.post("/auth/logout");
    return response.data;
  },
};

export default authService;