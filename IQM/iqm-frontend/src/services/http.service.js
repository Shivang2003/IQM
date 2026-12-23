import axios from "axios";
import { toast } from "sonner";
import Environment from "./Environment";
import { getAuthHeader } from "./auth-header";

const http = axios.create({
  baseURL: Environment.API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

http.interceptors.request.use(
  (config) => {
    const authHeader = getAuthHeader();

    if (authHeader) {
      config.headers.Authorization = authHeader;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      toast.error("Session expired. Please login again.");
    } 
    else if (status === 403) {
      toast.error("You don't have permission to perform this action.");
    } 
    else if (status === 404) {
      toast.error("Requested resource not found.");
    } 
    else if (status >= 500) {
      toast.error("Server error. Please try again later.");
    } 
    else if (error.code === "ECONNABORTED") {
      toast.error("Request timed out. Please try again.");
    } 
    else if (!error.response) {
      toast.error("Unable to connect to server.");
    } 
    else {
      toast.error(
        error.response.data?.message || "Something went wrong."
      );
    }

    return Promise.reject(error);
  }
);

export default http;