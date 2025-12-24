import { Avatar, Badge, Group, Stack } from "@mantine/core";
import { CustomBox, LeftBox, RightBox, UserInfo } from "./style";
import PropTypes from "prop-types";
import { CustomModal } from "@/components/modal";
import { useQuery } from "@tanstack/react-query";
import { request } from "@/shared/api/requests";
import { Spinner } from "@/components/spinner";

const baseURL = import.meta.env.VITE_API_BASE_URL;

export const ExecuteModal = ({ close, opened, row, kpiData=[] }) => {
  const { data: performers = [], isFetching } = useQuery({
    queryKey: ["get-kpi-performers", row],
    queryFn: () =>
      request(`/efficiency/kpi-performers/${row?.id}?type=${row?.type}`),
    select: (res) => res?.data,

    enabled: row?.id !== null,
  });

  return (
    <CustomModal close={close} opened={opened}>
      {isFetching ? (
        <Spinner isLoading={isFetching} />
      ) : (
        <Stack>
          {performers.map((performer) => {
            return (
              <CustomBox key={performer?.id}>
                <LeftBox>
                  <Avatar
                    src={baseURL + performer?.avatar}
                    alt="Iconuser"
                    style={{ width: 60, height: 60, flex: "none" }}
                    className="avatar"
                  />
                  <UserInfo>
                    <Badge className="badge">
                      {performer?.position ?? "---"}
                    </Badge>
                    <h3>{performer?.fullname}</h3>
                  </UserInfo>
                </LeftBox>
                <RightBox>
                  <Group className="right-group">
                    <p>
                      <span className="status-info">Vazifalar</span>
                      <span className="status-info">
                        {performer?.efficiency_all}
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
            );
          })}
        </Stack>
      )}
    </CustomModal>
  );
};

ExecuteModal.propTypes = {
  opened: PropTypes.bool,
  close: PropTypes.func,
  row: PropTypes.object,
};
