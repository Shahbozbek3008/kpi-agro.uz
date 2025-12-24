import { TableRow, Thead } from "@/styles/style";
import { Table } from "@mantine/core";
import React from "react";

export default function THead() {
  return (
    <Thead>
      <TableRow>
        {/* <th>
          <input type="checkbox" />
        </th> */}
        <th>T/r </th>
        <th>Vazifa</th>
        <th>O’lchov b.</th>
        <th>Reja</th>
        <th>Salmog’i</th>
        <th>Muddat</th>
        <th>Izoh</th>
        <th>Asos</th>
        <th>Bajaruvchi</th>
        <th>Amal</th>
      </TableRow>
    </Thead>
  );
}
