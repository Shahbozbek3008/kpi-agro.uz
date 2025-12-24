import { Container } from "@/styles/style";
import { Content } from "./style";
import { useList } from "./useList";
import { CustomTable } from "@/components/table";
import { Spinner } from "@/components/spinner";
import { FormProvider } from "react-hook-form";
import { CardLeadershipNoClick } from "@/components/cards/card-leadership/card";

export default function EstimateKpiLeadership() {
  const { form, data, onRate, columns, isLoading, tableData } = useList();

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onRate)}>
        <Container>
          {isLoading ? (
            <Spinner isLoading={isLoading} />
          ) : (
            <Content>
              <CardLeadershipNoClick item={data} />
              <CustomTable data={tableData} columns={columns} totals={data?.totals} />
            </Content>
          )}
        </Container>
      </form>
    </FormProvider>
  );
}
