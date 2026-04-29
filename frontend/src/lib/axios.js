import axios from "axios";
import axiosRetry from "axios-retry";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000/";

export const axiosInstance = axios.create({
  baseURL: `${BASE_URL}api`,
  withCredentials: true,
});

axiosRetry(axiosInstance, {
  retries: 3,
});
