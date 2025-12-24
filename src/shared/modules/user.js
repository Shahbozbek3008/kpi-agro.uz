import { request } from "../api/requests";

export const createUser = async (payload) =>
  await request("/auth/users-manipulation/", {
    method: "POST",
    data: payload,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const updateUser = async (payload) =>
  await request(`/auth/users-manipulation/${payload?.id}`, {
    method: "PATCH",
    data: payload,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const editUser = async (id) => await request(`/auth/user-edit/${id}`);
