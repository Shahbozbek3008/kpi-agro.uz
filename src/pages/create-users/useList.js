import { REACT_QUERY_KEYS } from "@/constants/react-query-keys";
import { getAllRequest } from "@/shared/modules/getAllRequest";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export const useList = () => {
  const [row, setRow] = useState(null);
  const { data: users = [], isLoading } = useQuery({
    queryKey: [REACT_QUERY_KEYS.USERS_LIST],
    queryFn: () => getAllRequest("auth/users"),
    select: (res) => res?.data,
  
  });

  const columns = [
    {
      id: 1,
      name: "T/r",
    },
    {
      id: 2,
      name: "F.I.Sh.",
    },
    {
      id: 3,
      name: "Tashkilot nomi",
    },
    {
      id: 4,
      name: "Lavozimi",
    },
    {
      id: 5,
      name: "Login",
    },
    {
      id: 6,
      name: "Amallar",
    },
  ];

  return {
    row,
    users,
    setRow,
    columns,
    isLoading,
  };
};
