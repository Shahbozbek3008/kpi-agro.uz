import { getAllRequest } from "@/shared/modules/getAllRequest";
import { useQuery } from "@tanstack/react-query";

export default function useKpiHooks() {
  const { data, isLoading } = useQuery(
    ["get_apply_status_info"],
    () => getAllRequest("auth/management-members"),
    {
      select: (res)=>{
        return res?.data?.data;
      }, 
      onError: (err) => {
        console.log(err);
      },
    }
  );
  return { data, isLoading };
}
