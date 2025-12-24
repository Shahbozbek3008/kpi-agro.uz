import { request } from "../api/requests";

export const putAllRequest = (url, data) => request.put(url, data);