import axios from "axios";
import { setUser, getUser } from "@/utils/user";

const baseURL = import.meta.env.VITE_API_BASE_URL;
// const baseURL = 'http://192.168.44.56:8000';

export const refreshToken = async () => {
  const user = getUser();
  const response = await axios
    .post(
      "auth/token/refresh/",
      {
        refresh: user?.refresh,
      },
      {
        baseURL,
        headers: {
          "Content-Type": "application/json",
        },
      }
    )
    .then((res) => {
      const newUser = { ...user, access: res.data?.access };
      setUser(JSON.parse(localStorage.getItem("user"))?.access, newUser);
    });

  return response;
};
