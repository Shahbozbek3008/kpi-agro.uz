import { clearUser, getUser } from "utils/user";
import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL;

const request = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});
request.interceptors.request.use(
  async (config) => {
    const user = getUser();
    if (user) {
      if (!user?.isExpiredAccess) {
        clearUser();
        window.location.href = "/";
        return config;
      }
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${user?.token}`,
      };
      return config;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export { request };
