import { REACT_QUERY_KEYS } from "@/constants/react-query-keys";
import { getAllRequest } from "@/shared/modules/getAllRequest";
import { Button, Text } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import IconDownload from "@/assets/icons/download.svg?react";
import dayjs from "dayjs";

export default function useData() {
  const form = useForm();

  const { data: formatedData = [] } = useQuery({
    queryKey: [REACT_QUERY_KEYS.USER_SELECT],
    queryFn: () => getAllRequest("/auth/user-select/"),
    select: (res) => {
      const formatedData = res?.data?.map((item) => ({
        value: String(item.id),
        label: item.fullname,
      }));
      return formatedData;
    },
    onSuccess: (res) => {
      form.setValue("fullName", res[0].value);
      return res;
    },
  });
  const baseURL = import.meta.env.VITE_API_BASE_URL;
  const { data: reports = [], isLoading } = useQuery({
    queryKey: [REACT_QUERY_KEYS.USER_REPORTS, form.watch("fullName")],
    queryFn: () =>
      getAllRequest(`/efficiency/user-reports/${form.watch("fullName")}/`),
    select: (res) => {
      const data = res?.data?.data?.map((item, i) => {
        return {
          id: item.id,
          number: i + 1,
          task: item.name ?? "-",
          plan: item.plan ?? "-",
          measure: item.unit ?? "-",
          weight: item.weight ?? "-",
          deadline: item.deadline ?? "-",
          ball: item.points ?? "-",
          comment: item.description ?? "-",
          document: item.basis_file,
          status: item.status_display ?? "-",
          statusKey: item.status ?? "-",
          children: item?.subs?.map((sub, index) => {
            return {
              id: sub.id,
              number: `${i + 1}.${index + 1}`,
              task: sub.name ?? "-",
              plan: sub.plan ?? "-",
              measure: sub.unit ?? "-",
              weight: sub.weight ?? "-",
              deadline: sub.deadline ?? "-",
              ball: sub.points ?? "-",
              comment: sub.description ?? "-",
              document: sub.basis_file,
              status: sub.status_display ?? "-",
              statusKey: sub.status ?? "-",
            };
          }),
        };
      });
      const excel = res?.data;
      return { data, excel };
    },
    onSuccess: (res) => {
      return res;
    },
    enabled: form.watch("fullName") ? true : false,
  });

  const columns = [
    {
      id: 1,
      name: "T/r",
      accessorKey: "number",
      icon: false,
    },
    {
      id: 2,
      name: "Vazifa",
      accessorKey: "task",
      icon: false,
    },
    {
      id: 4,
      name: "O’lchov b.",
      accessorKey: "measure",
      icon: false,
    },
    {
      id: 3,
      name: "Reja",
      accessorKey: "plan",
      icon: true,
      render: (row) => (
        <Text>{row?.plan === null ? "-" : row?.plan?.toLocaleString()}</Text>
      ),
    },

    {
      id: 5,
      name: "Salmog’i",
      accessorKey: "weight",
      icon: false,
    },
    {
      id: 6,
      name: "Muddat",
      accessorKey: "deadline",
      icon: true,
      render: (row) => <Text>{dayjs(row?.deadline).format("DD.MM.YYYY")}</Text>,
    },
    {
      id: 7,
      name: "Ball",
      accessorKey: "ball",
      icon: false,
    },
    {
      id: 8,
      name: "Izoh",
      accessorKey: "comment",
      icon: false,
    },
    {
      id: 9,
      name: "Hujjat",
      accessorKey: "document",
      icon: true,
      render: (row) => {
        return (
          <Button
            component={row?.document === null ? "button" : "a"}
            disabled={row?.document === null}
            href={baseURL + row?.document?.path}
            leftSection={<IconDownload />}
            className="table-action"
            onClick={(e) => {
              if (row?.document !== null) {
                e.stopPropagation();
              }
            }}
            target="_blank"
          >
            .pdf
          </Button>
        );
      },
    },
    {
      id: 10,
      name: "Status",
      accessorKey: "status",
      icon: true,
      render: (row) => (
        <Text
          size="14px"
          c={`var(${
            row?.statusKey == 1
              ? "--text-status-success"
              : row?.statusKey == 2
              ? "--text-accent-purple-accent"
              : row?.statusKey == 3
              ? "--text-status-warning"
              : "--text-status-destructive"
          })`}
        >
          {row?.status}
        </Text>
      ),
    },
  ];

  return { formatedData, form, data: reports, isLoading, columns };
}
