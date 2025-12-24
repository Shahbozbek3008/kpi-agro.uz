import { getAllRequest } from "@/shared/modules/getAllRequest";
import { patchAllRequest } from "@/shared/modules/patchAllRequest";
import { postAllRequest } from "@/shared/modules/postAllRequiest";
import { notifications } from "@mantine/notifications";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useFieldArray, useForm } from "react-hook-form";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { formSchema } from "./form.schena";
import { yupResolver } from "@hookform/resolvers/yup";
import dayjs from "dayjs";

export default function useCreateHooks() {
  const { id } = useParams();

  const location = useLocation();
  const navigate = useNavigate();
  const form = useForm({
    resolver: yupResolver(formSchema),
    defaultValues: {
      kpiData: [
      ],
    },
  });
  const {
    fields: kpiFields,
    append: kpiAppend,
    remove: kpiRemove,
  } = useFieldArray({
    control: form.control,
    name: "kpiData",
  });
 
  const { mutate, isLoading: buttonLoading } = useMutation(
    (data) => postAllRequest("/efficiency/modify-kpi/", data),
    {
      onSuccess: () => {
        navigate(`/dashboard/${location.pathname?.split("/")[2]}/staff/${id}`);
        notifications.show({
          title: "Success",
          message: `Vazifa muvaffaqiyatli ${
            updateForData?.kpi.length > 0 ? "yangilandi" : "qo'shildi"
          }!`,
          color: "teal",
        });
      },
      onError: (err) => {
        console.log(err);
        notifications.show({
          title: "Error",
          message: JSON.stringify(err?.response?.data?.detail),
          color: "red",
        });
      },
    }
  );
  const { data: userData, isLoading } = useQuery(
    ["get_user_info"],
    () => getAllRequest(`/auth/user/${id}`),
    {
      select: (res) => {
        return res?.data;
      },
      onError: (err) => {
        console.log(err);
      },
    }
  );
  const { data: userSelectOptions = [] } = useQuery(
    ["get_user_select_info"],
    () => getAllRequest(`/auth/user-select`),
    {
      select: (res) => {
        const selectData = res?.data.map((item) => ({
          value: String(item.id),
          label: item.fullname,
          image: item.avatar,
        }));
        return selectData;
      },
      onError: (err) => {
        console.log(err);
      },
    }
  );
  const { data: updateForData } = useQuery(
    ["get_kpi_update_info"],
    () => getAllRequest(`/efficiency/user-kpi/${id}/`),
    {
      select: (res) => {
        return res?.data;
      },
      onSuccess: (res) => {
        const data = res?.kpi?.map((item) => {
          return {
            ...item,
            deadline: new Date(item?.deadline),
            basis: item?.basis_file,
            basis_file: item?.basis_file?.id,
            performers: item?.performers?.map((itms) => {
              return String(itms.id);
            }),
            user: id,
            subs: item?.subs?.map((itm) => {
              return {
                ...itm,
                kpi_id: itm?.id,
                deadline: new Date(itm.deadline),
                basis: itm?.basis_file,
                basis_file: itm?.basis_file?.id,
                performers: itm?.performers?.map((itms) => {
                  return String(itms.id);
                }),
              };
            }),
          };
        });
        form.reset({
          kpiData: data,
        });
      },
      onError: (err) => {
        console.log(err);
      },
    }
  );

  const onClickField = () => {
    kpiAppend({
      name: "",
      unit: "",
      deadline: "",
      plan: "",
      weight: "",
      description: "",
      performers: [],
      subs: [],
      basis_file: null,
      user: id,
    });
  };

  const onSubmit = (data) => {
    const newdata = data?.kpiData?.map((item) => {
      return {
        ...item,
        id: item?.kpi_id ?? item?.id,
        deadline: dayjs(item?.deadline).format("YYYY-MM-DD"),
        subs: item?.subs?.map((itm) => {
          return {
            ...itm,
            deadline: dayjs(itm?.deadline).format("YYYY-MM-DD"),
          };
        }),
      };
    });
    mutate(JSON.stringify(newdata));
  };



  return {
    userData,
    isLoading,
    form,
    kpiFields,
    onClickField,
    onSubmit,
    userSelectOptions,
    buttonLoading,
    kpiRemove,
  };
}
