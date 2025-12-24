import { Container, Wrapper } from "@/styles/style";
import { Grid } from "@mantine/core";
import { Card } from "./components/card";
import { Content } from "./style";
import { useList } from "./useList";
import { Spinner } from "@/components/spinner";

const Baholash = () => {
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
                  <Grid.Col span={{ base: 12, md: 12, lg: 6 }} key={v?.id}>
                    <Card id={v?.id} item={v} />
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

export default Baholash;
