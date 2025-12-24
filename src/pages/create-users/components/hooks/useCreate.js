// import { request } from "@shared/api/requests";

import { useForm } from "react-hook-form";
import { formSchema } from "./form.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notifications } from "@mantine/notifications";
import { REACT_QUERY_KEYS } from "@/constants/react-query-keys";
import { createUser, updateUser } from "@/shared/modules/user";

export default function useCreate({ onClose, row }) {
  const queryClient = useQueryClient();
  const [files, setFiles] = useState(null);
  const form = useForm({
    resolver: yupResolver(formSchema),
  });

  const { mutate, isLoading } = useMutation(
    (data) =>
      row?.id ? updateUser({ id: row?.id, ...data }) : createUser(data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [REACT_QUERY_KEYS.USERS_LIST],
        });
        onClose();
        notifications.show({
          title: "Success",
          message: `Foydalanuvchi muvaffaqiyatli ${
            row?.id ? "yangilandi" : "yaratildi"
          }!`,
          color: "teal",
        });
      },
      onError: (err) => {
        notifications.show({
          title: "Error",
          message: err?.response?.data?.detail,
          color: "red",
        });
      },
    }
  );

  const onSubmit = (data) => {
    if (row?.id) {
      if (String(files).includes("https://kpiapi.agro.uz")) {
        mutate({ ...data, avatar: null });
      } else {
        mutate({ ...data, avatar: files });
      }
    } else {
      mutate({ ...data, avatar: files });
    }
  };
  return { form, onSubmit, files, setFiles, isLoading };
}
