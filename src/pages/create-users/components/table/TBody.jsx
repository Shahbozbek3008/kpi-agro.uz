/* eslint-disable react/prop-types */
import { Empty } from "@/components/empty";
import { TableRow, Tbody } from "@/styles/style";
import { ActionIcon } from "@mantine/core";
import IconEdit from "@/assets/icons/pencil.svg?react";
import { MdOutlineDelete } from "react-icons/md";
import { Delete } from "../delete";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";

export default function TBody({
  data = [],
  columns = [],
  open: createOpen,
  setRow,
}) {
  const [rowId, setRowId] = useState(null);
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <Tbody>
      {data.length === 0 ? (
        <tr>
          <td colSpan={columns.length}>
            <Empty />
          </td>
        </tr>
      ) : (
        data?.map((item, index) => (
          <TableRow key={index}>
            <td>{index + 1}</td>
            <td>{item?.fullname} </td>
            <td>{item?.organization ?? "-"} </td>
            <td>{item?.position} </td>
            <td>{item?.username} </td>
            <td style={{ display: "flex", gap: 4 }}>
              <ActionIcon
                style={{ background: "transparent" }}
                onClick={() => {
                  createOpen();
                  setRow(item);
                }}
              >
                <IconEdit />
              </ActionIcon>
              <ActionIcon
                style={{ background: "transparent" }}
                onClick={() => {
                  open();
                  setRowId(item?.id);
                }}
              >
                <MdOutlineDelete
                  color="var(--text-status-destructive)"
                  width={24}
                  height={24}
                  size={24}
                />
              </ActionIcon>
            </td>
          </TableRow>
        ))
      )}
      <Delete opened={opened} close={close} id={rowId} />
    </Tbody>
  );
}
