import { deleteAllRequest } from "@/shared/modules/deleteAllRequest";
import { notifications } from "@mantine/notifications";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function useDeleteKpi() {
  const { mutate } = useMutation({
    mutationFn: (id) =>
      deleteAllRequest(`/efficiency/destroy-certain-kpi/${id}`),
  });
  const { mutate: mutateForSub } = useMutation({
    mutationFn: (id) =>
      deleteAllRequest(`/efficiency/destroy-certain-kpi/${id}`),
  });

  return { mutate, mutateForSub };
}
