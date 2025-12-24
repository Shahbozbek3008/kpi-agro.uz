import React from "react";
import THead from "./THead";
import TBody from "./TBody";
import { Table } from "@/styles/style";

export default function TableComp({ data, userSelectOptions, deleteKpi }) {
  return (
    <Table>
      <THead />
      <TBody
        data={data}
        userSelectOptions={userSelectOptions}
        deleteKpi={deleteKpi}
      />
    </Table>
  );
}
