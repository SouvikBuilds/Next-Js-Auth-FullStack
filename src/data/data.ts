import { config } from "@/config/envConfig";
import axios from "axios";

const apiData = axios.create({
  baseURL: config.DOMAIN,
  withCredentials: true,
});

export default apiData;
