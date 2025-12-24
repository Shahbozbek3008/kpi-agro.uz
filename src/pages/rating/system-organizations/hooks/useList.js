import { REACT_QUERY_KEYS } from "@/constants/react-query-keys";
import { getAllRequest } from "@/shared/modules/getAllRequest";
import { useQuery } from "@tanstack/react-query";

export const useList = () => {
  const { data = [], isLoading } = useQuery(
    [REACT_QUERY_KEYS.SYSTEM_ORGANIZATIONS],
    () => getAllRequest("/auth/system-members/"),
    {
      select: (res) => {
        return res?.data?.data;
      },
      onError: (err) => {
        console.log(err);
      },
    }
  );
  return { data, isLoading };
};
