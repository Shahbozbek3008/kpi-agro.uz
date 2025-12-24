import { Container, Wrapper } from "@/styles/style";
import { Grid, LoadingOverlay } from "@mantine/core";
import { CardLeadership } from "@/components/cards/isHovercardLeadership";
import { Content } from "./style";
import useKpiHooks from "./components/hooks/useKpiHooks";
import { Spinner } from "@/components/spinner/index.js";

export default function AddKpiDashboard() {
  const { data, isLoading } = useKpiHooks();
  return (
    <Wrapper>
      <Spinner isLoading={isLoading} />
      <Content>
        <Grid>
          {data?.map((item, i) => {
            return (
              <Grid.Col span={{ base: 12, md: 6, lg: 6 }} key={i}>
                <CardLeadership item={item} id={i + 1} />
              </Grid.Col>
            );
          })}
        </Grid>
      </Content>
    </Wrapper>
  );
}
