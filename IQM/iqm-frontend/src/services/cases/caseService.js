import http from "../http.service";

export const getAllCases = async (payload) => {
  const response = await http.post("/cases/search",payload);
  return response.data.data;
};

export const getCaseAssignees = async () => {
  const response = await http.get("/cases/assignees");
  return response.data.data;
};