import { CardLeadership } from "@/components/cards/isHovercardLeadership";
import { Container, Content } from "@/styles/style";
import { useList } from "./useList";
import { CustomTable } from "@/components/table";
import { ExecuteModal } from "./components/execute-modal";
import { TabLayout } from "./components/tabs";
import { Structure } from "./components/structure";
import { Spinner } from "@/components/spinner";

const StaffMinistry = () => {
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
          <CardLeadership item={staff} />
          <TabLayout value={controlPerms} setValue={setControlPerms}>
            {controlPerms === "ministry" ? (
              <CustomTable
                data={data}
                columns={columns}
                loading={isLoading}
                totals={staff?.totals}
              />
            ) : (
              <Structure />
            )}
          </TabLayout>
        </Content>
      )}
      <ExecuteModal
        close={close}
        opened={opened}
        row={row}
        kpiData={data?.performers}
      />
    </Container>
  );
};

export default StaffMinistry;
