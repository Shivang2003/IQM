import http from "../http.service";

export const getDashboard = async () => {
  const response = await http.get("/dashboard");
  return response.data.data;
};