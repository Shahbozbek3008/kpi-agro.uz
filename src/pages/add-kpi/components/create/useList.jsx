import { Avatar, Button } from "@mantine/core";
import IconDownload from "@/assets/icons/download.svg?react";

export const useList = () => {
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
      id: 5,
      name: "O’lchov b.",
      accessorKey: "measure",
      icon: false,
    },
    {
      id: 3,
      name: "Reja",
      accessorKey: "plan",
      icon: false,
    },
    {
      id: 4,
      name: "Amalda",
      accessorKey: "fact",
      icon: false,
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
      icon: false,
    },
    {
      id: 6,
      name: "Ball",
      accessorKey: "ball",
      icon: false,
    },
    {
      id: 7,
      name: "%",
      accessorKey: "percent",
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
      name: "Asos",
      accessorKey: "basis",
      icon: true,
      render: (row) => (
        <Button
          leftSection={<IconDownload />}
          className="table-action"
          onClick={(e) => {
            e.stopPropagation();
            console.log(row, "row");
          }}
        >
          .pdf
        </Button>
      ),
    },
    {
      id: 10,
      name: "Bajaruvchi",
      accessorKey: "executor",
      icon: true,
      render: () => (
        <Avatar.Group onClick={(e) => e.stopPropagation()}>
          <Avatar src="image.png" />
          <Avatar src="image.png" />
          <Avatar src="image.png" />
          <Avatar>+5</Avatar>
        </Avatar.Group>
      ),
    },
  ];

  const data = [
    {
      id: 1,
      number: "1",
      task: "Paxta ekish...|",
      plan: "12",
      fact: "10",
      measure: "tonna",
      weight: "100",
      deadline: "13.12.2023",
      ball: "10",
      percent: "100",
      comment: "Bajarildi",
      basis: "Asos",
      executor: "Bajaruvchi",
      children: [
        {
          id: 10,
          number: "1.1",
          task: "Paxta ekish...|",
          plan: "12",
          fact: "10",
          measure: "tonna",
          weight: "100",
          deadline: "13.12.2023",
          ball: "10",
          percent: "100",
          comment: "Bajarildi",
          basis: "Asos",
          executor: "Bajaruvchi",
        },
        {
          id: 16,
          number: "1.2",
          task: "Paxta ekish...|",
          plan: "12",
          fact: "10",
          measure: "tonna",
          weight: "100",
          deadline: "13.12.2023",
          ball: "10",
          percent: "100",
          comment: "Bajarildi",
          basis: "Asos",
          executor: "Bajaruvchi",
        },
      ],
    },
    {
      id: 2,
      number: "1",
      task: "Paxta ekish...|",
      plan: "12",
      fact: "10",
      measure: "tonna",
      weight: "100",
      deadline: "13.12.2023",
      ball: "10",
      percent: "100",
      comment: "Bajarildi",
      basis: "Asos",
      executor: "Bajaruvchi",
      children: [
        {
          id: 13,
          number: "1.1",
          task: "Paxta ekish...|",
          plan: "12",
          fact: "10",
          measure: "tonna",
          weight: "100",
          deadline: "13.12.2023",
          ball: "10",
          percent: "100",
          comment: "Bajarildi",
          basis: "Asos",
          executor: "Bajaruvchi",
        },
        {
          id: 14,
          number: "1.2",
          task: "Paxta ekish...|",
          plan: "12",
          fact: "10",
          measure: "tonna",
          weight: "100",
          deadline: "13.12.2023",
          ball: "10",
          percent: "100",
          comment: "Bajarildi",
          basis: "Asos",
          executor: "Bajaruvchi",
        },
        {
          id: 15,
          number: "1.3",
          task: "Paxta ekish...|",
          plan: "12",
          fact: "10",
          measure: "tonna",
          weight: "100",
          deadline: "13.12.2023",
          ball: "10",
          percent: "100",
          comment: "Bajarildi",
          basis: "Asos",
          executor: "Bajaruvchi",
        },
      ],
    },
  ];

  return {
    data,
    columns,
  };
};
