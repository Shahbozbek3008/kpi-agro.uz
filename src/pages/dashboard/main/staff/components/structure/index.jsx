import { Content } from "@/styles/style";
import { Avatar, Badge, Grid, Group } from "@mantine/core";
import { CustomBox, LeftBox, RightBox, UserInfo } from "./style";
import { useQuery } from "@tanstack/react-query";
import { getAllRequest } from "@/shared/modules/getAllRequest";
import { REACT_QUERY_KEYS } from "@/constants/react-query-keys";
import { useParams } from "react-router-dom";
import { Spinner } from "@/components/spinner";
import { Empty } from "@/components/empty";

const baseURL = import.meta.env.VITE_API_BASE_URL;

export const Structure = () => {
  const { id } = useParams();

  const { data: structure = [], isLoading } = useQuery({
    queryKey: [REACT_QUERY_KEYS.STRUCTURE],
    queryFn: () => getAllRequest(`efficiency/kpi-structure/${id}`),
    select: (res) => res?.data,
  });

  return (
    <Content>
      {isLoading ? (
        <Spinner isLoading={isLoading} />
      ) : structure.length === 0 ? (
        <Empty message="Hodimlar mavjud emas" className="empty-text" />
      ) : (
        <Grid>
          {structure.map((item) => {
            return (
              <Grid.Col span={{ base: 12, md: 6, lg: 6 }} key={item?.id}>
                <CustomBox>
                  <LeftBox>
                    <Avatar
                      src={baseURL + item?.avatar}
                      alt="Iconuser"
                      style={{ width: 60, height: 60 }}
                      className="avatar"
                    />
                    <UserInfo>
                      <Badge className="badge">{item?.position}</Badge>
                      <h3>{item?.fullname}</h3>
                    </UserInfo>
                  </LeftBox>
                  <RightBox>
                    <Group className="right-group">
                      <p>
                        <span className="status-info">Vazifalar</span>
                        <span className="status-info">
                          {item?.efficiency_all}
                        </span>
                      </p>
                      {/* <p>
                        <span className="status-warning">Bajarilmagan</span>
                        <span className="status-warning">12</span>
                      </p>
                      <p>
                        <span className="status-success">KPI</span>
                        <Progress />
                      </p> */}
                    </Group>
                  </RightBox>
                </CustomBox>
              </Grid.Col>
            );
          })}
        </Grid>
      )}
    </Content>
  );
};
