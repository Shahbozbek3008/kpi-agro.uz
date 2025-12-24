import { request } from "../api/requests";

export const patchAllRequest = (url, data) => request.patch(url, data);