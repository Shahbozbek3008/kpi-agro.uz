import { request } from "../api/requests";

export const postAllRequest = (url, data, params) => request.post(url, data, params);
