import axios from "axios";
import RouteNames from "../routing/RouteNames";

const baseURL = import.meta.env.VITE_API_BASE_URL;
const token = import.meta.env.VITE_API_TOKEN;

const axiosClient = axios.create({
  baseURL: baseURL,
});

axiosClient.interceptors.request.use((config) => {
  config.headers.Authorization =
    `Bearer ${token}`;
  return config;
});

export default axiosClient;
