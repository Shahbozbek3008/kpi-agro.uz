import { TableRow, Tbody } from "@/styles/style";
import { Button } from "@mantine/core";
import React from "react";
import { FormProvider, useFieldArray, useFormContext } from "react-hook-form";
import TRow from "./TRow";

export default function TBody({ data = [], userSelectOptions, deleteKpi }) {
  return (
    <Tbody>
      {data.map((item, index) => {
        return (
          <TRow
            item={item}
            index={index}
            key={item?.id}
            userSelectOptions={userSelectOptions}
            deleteKpi={deleteKpi}
          />
        );
      })}
    </Tbody>
  );
}
