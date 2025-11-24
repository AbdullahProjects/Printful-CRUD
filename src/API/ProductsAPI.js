import axios from "axios";
import axiosClient from "../utils/axios/AxiosClient";

const getCatalogProducts = async () => {
  try {
    const response = await axiosClient.get(`/products`);
    console.log("API Response:", response);
    return response.data;
  } catch (e) {
    console.error("Error fetching catalog products:", e);
    throw e;
  }
};

export { getCatalogProducts };
