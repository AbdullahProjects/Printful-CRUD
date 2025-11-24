import axios from "axios";
import RouteNames from "../routing/RouteNames";

const axiosClient = axios.create({
  baseURL: RouteNames.baseURL,
});

axiosClient.interceptors.request.use((config) => {
  config.headers.Authorization =
    "Bearer lBIMDdOhNgHGh6TaP3aBv568eaQUfur05YLd4ebU";
  return config;
});

export default axiosClient;
