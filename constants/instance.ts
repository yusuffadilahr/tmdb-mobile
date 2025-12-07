import axios from "axios";

const baseURL = process.env.EXPO_PUBLIC_BASE_URL_API;
export const axiosInstance = axios.create({ baseURL });
