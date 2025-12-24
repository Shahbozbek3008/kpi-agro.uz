import { Card } from "@/components/cards/card";
import { Container, Content } from "@/styles/style";
import { useList } from "./useList";
import { CustomTable } from "@/components/table";
import { ExecuteModal } from "./components/execute-modal";
import { TabLayout } from "./components/tabs";
import { Structure } from "./components/structure";
import { Spinner } from "@/components/spinner";

const Staff = () => {
  const {
    row,
    staff,
    data,
    close,
    opened,
    columns,
    isLoading,
    controlPerms,
    setControlPerms,
  } = useList();

  return (
    <Container>
      {isLoading ? (
        <Spinner isLoading={isLoading} />
      ) : (
        <Content>
          <Card item={staff} />
          <TabLayout value={controlPerms} setValue={setControlPerms}>
            {controlPerms === "ministry" ? (
              <CustomTable data={data} columns={columns} loading={isLoading} totals={staff?.totals}/>
            ) : (
              <Structure />
            )}
          </TabLayout>
        </Content>
      )}
      <ExecuteModal close={close} opened={opened} row={row} kpiData={data}/>
    </Container>
  );
};

export default Staff;
