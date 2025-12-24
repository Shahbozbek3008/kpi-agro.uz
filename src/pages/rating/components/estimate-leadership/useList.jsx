/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react-hooks/exhaustive-deps */
import { Fragment, useState } from "react";
import { Badge, Button, Text } from "@mantine/core";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { request } from "@/shared/api/requests";
import { Input } from "@/components/input";
import { AvatarGroup } from "@/components/avatar.group";
import FileUpload from "@/components/fileUpload";
import { notifications } from "@mantine/notifications";
import IconDownload from "@/assets/icons/download.svg?react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { REACT_QUERY_KEYS } from "@/constants/react-query-keys";
import dayjs from "dayjs";
import { CheckButton } from "./style";
import { DATE_FORMAT } from "@/constants/date";
import IconEdit from "@/assets/icons/pencil.svg?react";
import { RiEdit2Line } from "react-icons/ri";

const baseURL = import.meta.env.VITE_API_BASE_URL;

export const useList = () => {
  const form = useForm();
  const { id } = useParams();
  const [row, setRow] = useState(null);

  const {
    data: rate = {
      tableData: [],
      rating: null,
    },
    isLoading,
    refetch,
  } = useQuery({
    queryKey: [REACT_QUERY_KEYS.KPI_RATE],
    queryFn: () => request(`/efficiency/user-rate-kpi/${id}`),
    select: (res) => {
      const newData = res?.data;
      const newData2 = res?.data?.kpi?.map(({ subs, ...rest }, parentI) => ({
        number: parentI + 1,
        type: 1,
        children: subs?.map((child, childI) => ({
          type: 2,
          number: `${parentI + 1}.${childI + 1}`,
          ...child,
        })),
        ...rest,
        id: rest?.kpi_id,
      }));

      return {
        tableData: newData2,
        rating: newData,
      };
    },
    onSuccess: (res) => {
      res?.tableData?.forEach((item) => {
        form.setValue(`fact_${item?.id}`, item?.fact);
      });
    },
  });

  const { mutate } = useMutation(
    (data) => request.patch(`/efficiency/rate-kpi/${row?.id}/?type=1`, data),
    {
      onSuccess: (res) => {
        refetch();
        notifications.show({
          title: "Success",
          message: res?.data?.detail,
          color: "teal",
        });
      },
    }
  );

  const onRate = (data) => {
    const newData = Object.entries(data).map(([key, value]) => {
      const newKey = key
        .split("_")
        .filter((v) => String(v) !== String(row?.id))
        .join("_");
      return [newKey, value];
    });
    const payload = Object.fromEntries(newData);
    mutate({
      fact: Number(payload?.fact),
      report_file: Number(payload?.report_file),
    });
  };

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
      accessorKey: "name",
      icon: false,
    },
    {
      id: 5,
      name: "O’lchov b.",
      accessorKey: "unit",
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
      id: 4,
      name: "Amalda",
      accessorKey: "fact",
      icon: true,
      render: (row) => {
        return (
          <Fragment>
            {row?.children?.length > 0 ? (
              <p>
                {row?.fact === null ? (
                  <Badge
                    color="var(--mantine-color-blue-light)"
                    style={{ fontFamily: "Inter" }}
                  >
                    Ma'lumot yo'q
                  </Badge>
                ) : (
                  row?.fact
                )}
              </p>
            ) : (
              <Input
                type="number"
                name={`fact_${row?.id}`}
                control={form.control}
                // defaultValue={String(row?.fact)}
                onClick={(e) => {
                  e.stopPropagation();
                  setRow(row);
                }}
                handleChange={(e) => {
                  setRow(row);
                }}
                style={{ minWidth: 120, maxWidth: 150 }}
              />
            )}
          </Fragment>
        );
      },
    },

    {
      id: 12,
      name: "Salmog’i",
      accessorKey: "weight",
      icon: false,
    },
    {
      id: 11,
      name: "Muddat",
      accessorKey: "deadline",
      icon: true,
      render: (row) => {
        return <p>{dayjs(row?.deadline).format(DATE_FORMAT)}</p>;
      },
    },
    {
      id: 6,
      name: "Ball",
      accessorKey: "points",
      icon: true,
      render: (row) => <p>{row?.points === null ? "-" : row?.points}</p>,
    },
    {
      id: 7,
      name: "%",
      accessorKey: "percent",
      icon: true,
      render: (row) => <p>{row?.percent === null ? "-" : row?.percent}</p>,
    },
    {
      id: 8,
      name: "Izoh",
      accessorKey: "description",
      icon: false,
    },
    {
      id: 9,
      name: "Asos",
      accessorKey: "basis",
      icon: true,
      render: (row) => {
        return (
          <Button
            leftSection={<IconDownload />}
            component={row?.basis_file === null ? "button" : "a"}
            className="table-action"
            href={baseURL + row?.basis_file?.path}
            disabled={row?.basis_file === null}
            onClick={(e) => {
              if (row?.basis_file !== null) {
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
      name: "Hisobot",
      accessorKey: "report",
      icon: true,
      render: (row) => (
        <FileUpload control={form.control} name={`report_${row?.id}`} />
      ),
    },
    {
      id: 1111,
      name: "Bajaruvchi",
      accessorKey: "executor",
      icon: true,
      render: (row) => {
        return (
          <Fragment>
            {row?.performers?.length === 0 ? (
              <p>-</p>
            ) : (
              <AvatarGroup images={row?.performers} />
            )}
          </Fragment>
        );
      },
    },
    {
      id: 12111,
      name: "Amallar",
      accessorKey: "actions",
      icon: true,
      render: (row) => {
        return (
          <Fragment>
            {row?.children?.length > 0 ? (
              <p>-</p>
            ) : row?.points ? (
              <Button
                className="estimate-btn save"
                leftSection={<RiEdit2Line />}
                type="submit"
                onClick={(e) => {
                  e.stopPropagation();
                  setRow(row);
                }}
                disabled={
                  form.watch(`fact_${row?.id}`) == undefined ||
                  form.watch(`fact_${row?.id}`) == "null" ||
                  form.watch(`fact_${row?.id}`) == ""
                }
              >
                Qayta yuborish
              </Button>
            ) : (
              <CheckButton
                className="estimate-btn save"
                disabled={
                  form.watch(`fact_${row?.id}`) == undefined ||
                  form.watch(`fact_${row?.id}`) == "null" ||
                  form.watch(`fact_${row?.id}`) == ""
                }
                onClick={(e) => {
                  e.stopPropagation();
                  setRow(row);
                }}
                type="submit"
              >
                Baholash
              </CheckButton>
            )}
          </Fragment>
        );
      },
    },
  ];

  return {
    form,
    data: rate.rating,
    onRate,
    columns,
    isLoading,
    tableData: rate.tableData,
  };
};
