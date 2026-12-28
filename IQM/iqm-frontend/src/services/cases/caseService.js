import http from "../http.service";

export const getAllCases = async (payload) => {
  const response = await http.post("/cases/search",payload);
  return response.data.data;
};