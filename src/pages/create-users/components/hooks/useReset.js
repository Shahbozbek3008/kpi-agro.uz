import { REACT_QUERY_KEYS } from "@/constants/react-query-keys";
import { editUser } from "@/shared/modules/user";
import { useQuery } from "@tanstack/react-query";

const baseURL = import.meta.env.VITE_API_BASE_URL;

export const useReset = ({ row, reset, setFiles }) => {
  return useQuery({
    queryKey: [REACT_QUERY_KEYS.USER_DETAILS],
    queryFn: () => editUser(row?.id),
    select: (res) => res?.data,
    onSuccess: (res) => {
      setFiles(baseURL + res?.avatar);
      reset({ ...res });
    },
    enabled: !!row?.id
  });
};
