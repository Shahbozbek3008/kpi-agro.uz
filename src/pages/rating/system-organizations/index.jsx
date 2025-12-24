import { Container, Content, Wrapper } from "@/styles/style";
import React from "react";
import { Grid } from "@mantine/core";
import { Spinner } from "@/components/spinner";
import { useList } from "./hooks/useList";
import { Card } from "@/components/cards/isHovercard";;

export default function SystemOrganizationsRating() {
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
                  <Grid.Col span={{ base: 12, lg: 6 }} key={v?.id}>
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
}
