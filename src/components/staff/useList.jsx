import IconDownload from "@/assets/icons/download.svg?react";
import { AvatarGroup } from "@/components/avatar.group";
import { REACT_QUERY_KEYS } from "@/constants/react-query-keys";
import { getAllRequest } from "@/shared/modules/getAllRequest";
import { Button, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";
import { useState } from "react";
import { useParams } from "react-router-dom";

const baseURL = import.meta.env.VITE_API_BASE_URL;

export const useList = () => {
  const { id } = useParams();
  const [opened, { open, close }] = useDisclosure(false);
  const [controlPerms, setControlPerms] = useState("ministry");
  const [row, setRow] = useState({
    id: null,
    type: 1,
  });

  const {
    data: staff = {
      kpi: [],
      staffInfo: null,
    },
    isLoading,
  } = useQuery({
    queryKey: [REACT_QUERY_KEYS.USER_KPI],
    queryFn: () => getAllRequest(`/efficiency/user-kpi/${id}?type=1`),
    select: (res) => {
      const newData = res?.data;
      const newData2 = res?.data?.kpi?.map(({ subs, ...rest }, parentI) => ({
        number: parentI + 1,
        type: 1,
        id: rest?.kpi_id,
        children: subs?.map((child, childI) => ({
          type: 2,
          number: `${parentI + 1}.${childI + 1}`,
          ...child,
        })),
        ...rest,
      }));
      return {
        kpi: newData2,
        staffInfo: newData,
      };
    },
  });

  const handleOpen = (e, id, type) => {
    e.stopPropagation();
    open();
    setRow({ id, type });
  };

  const columns = [
    {
      id: 1,
      name: "T/r",
      accessorKey: "number",
      icon: true,
      render: (row) => <Text>{row?.number}</Text>,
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
      // icon: true,
    },
    {
      id: 3,
      name: "Reja",
      accessorKey: "plan",
      icon: true,
      render: (row) => <Text>{row?.plan === null ? "-" : row?.plan?.toLocaleString()}</Text>,
    },
    {
      id: 4,
      name: "Amalda",
      accessorKey: "fact",
      icon: true,
      render: (row) => <Text>{row?.fact === null ? "-" : row?.fact?.toLocaleString()}</Text>,
    },
    
    {
      id: 12,
      name: "Salmog’i",
      accessorKey: "weight",
      icon: true,
      render: (row) => <Text>{row?.weight === null ? "-" : row?.weight}</Text>,
    },
    {
      id: 11,
      name: "Muddat",
      accessorKey: "deadline",
      icon: true,
      render: (row) => <Text>{dayjs(row?.deadline).format("DD.MM.YYYY")}</Text>,
    },
    {
      id: 6,
      name: "Ball",
      accessorKey: "points",
      icon: true,
      render: (row) => <Text>{row?.points ?? "-"}</Text>,
    },
    {
      id: 7,
      name: "%",
      accessorKey: "percent",
      icon: true,
      render: (row) => (
        <Text>{row?.percent === null ? "-" : row?.percent}</Text>
      ),
    },
    {
      id: 8,
      name: "Izoh",
      accessorKey: "description",
      icon: true,
      render: (row) => (
        <Text>{row?.description == "" ? "Izoh yo'q" : row?.description}</Text>
      ),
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
      name: "Bajaruvchi",
      accessorKey: "executor",
      icon: true,
      render: (row) => (
        <AvatarGroup
          images={row?.performers}
          onClick={(e) => handleOpen(e, row?.id, row?.type)}
        />
      ),
    },
  ];

  return {
    row,
    staff: staff?.staffInfo,
    data: staff?.kpi,
    close,
    opened,
    columns,
    isLoading,
    controlPerms,
    setControlPerms,
  };
};
