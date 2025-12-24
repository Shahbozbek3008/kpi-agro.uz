import React from "react";
import ReportsUpload from "./upload";
import { Flex, Loader, Text } from "@mantine/core";
import { CustomTable } from "@/components/table";
import useData from "./upload/hooks/useData";
import { Spinner } from "@/components/spinner";

export default function ReportsComponent() {
  const { data, columns, isLoading, form, formatedData } = useData();
  return (
    <Flex direction={"column"} gap={"30px"} align={"center"}>
      <ReportsUpload form={form} formatedData={formatedData} data={data} />
      {isLoading ? (
        <Spinner isLoading={isLoading} />
      ) : (
        <CustomTable data={data.data} columns={columns} loading={isLoading} />
      )}
    </Flex>
  );
}
