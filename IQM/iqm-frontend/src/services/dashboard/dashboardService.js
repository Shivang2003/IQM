import http from "../http.service";

export const getDashboard = async () => {
  const response = await http.get("/dashboard/stats");
  return response.data.data;
};

export const getMyMailboxes = async () => {
  const response = await http.get("/dashboard/mailboxes");
  return response.data.data;
};

export const getMyTasks = async () => {
  const response = await http.get("/dashboard/my-tasks");
  return response.data.data;
};