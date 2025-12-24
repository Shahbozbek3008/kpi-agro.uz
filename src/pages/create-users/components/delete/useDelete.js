import { REACT_QUERY_KEYS } from "@/constants/react-query-keys";
import { deleteAllRequest } from "@/shared/modules/deleteAllRequest";
import { notifications } from "@mantine/notifications";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useDelete = ({ id, close }) => {
  const queryClient = useQueryClient();

  const { mutate, isLoading } = useMutation(
    (data) => deleteAllRequest(`/auth/users-manipulation/${data}`),
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [REACT_QUERY_KEYS.USERS_LIST],
        });
        close();
        notifications.show({
          title: "Success",
          message: "Foydalanuvchi muvaffaqiyatli yaratildi!",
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

  const handleDelete = () => {
    mutate(id);
  };

  return { handleDelete, isLoading };
};
