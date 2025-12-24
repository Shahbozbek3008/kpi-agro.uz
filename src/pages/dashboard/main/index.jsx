import { Container, Wrapper } from "@/styles/style";
import { Grid } from "@mantine/core";
import { CardLeadership } from "../../../components/cards/isHovercardLeadership";
import { Content } from "./style";
import { useList } from "./useList";
import { Spinner } from "@/components/spinner";

const Main = () => {
  const { data, isLoading } = useList();

  return (
    <Wrapper>
      <Container>
        <Content>
          <Grid>
            {isLoading ? (
              <Spinner isLoading={isLoading} />
            ) : (
              data.map((v) => {
                return (
                  <Grid.Col span={{ base: 12, md: 6, lg: 6 }} key={v?.id}>
                    <CardLeadership id={v?.id} item={v} />
                  </Grid.Col>
                );
              })
            )}
          </Grid>
        </Content>
      </Container>
    </Wrapper>
  );
};

export default Main;
