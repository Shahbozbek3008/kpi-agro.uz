import { request } from "../api/requests";

export const login = (payload) => request.post("/auth/token/", payload);
