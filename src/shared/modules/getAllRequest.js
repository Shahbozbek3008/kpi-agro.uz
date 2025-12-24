import { request } from "../api/requests";

export const getAllRequest = (url, params) =>
  request(url, {
    params,
  });
