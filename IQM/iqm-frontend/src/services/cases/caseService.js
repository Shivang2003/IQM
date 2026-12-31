import http from "../http.service";

export const getAllCases = async (payload) => {
  const response = await http.post("/cases/search",payload);
  return response.data.data;
};

export const getCaseAssignees = async () => {
  const response = await http.get("/cases/assignees");
  return response.data.data;
};

export const getCaseById = async (caseId) => {
  const response = await http.get(`/cases/29760998`);
  return response.data.data;
};

export const getCaseStages = async (caseId) => {
  const response = await http.get(`/cases/29760998/stages`);
  return response.data.data;
};

export const getCaseMails = async (caseId) => {
  const response = await http.get(`/cases/29760998/messages`);
  return response.data.data;
};

export const getCaseInsights = async (caseId) => {
  const response = await http.get(`/cases/29760998/insights`);
  return response.data.data;
};