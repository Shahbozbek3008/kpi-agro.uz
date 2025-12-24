import { Avatar, Badge } from "@mantine/core";
import { CardPanel, Left, PText, Right, Status, UserInfo } from "./style";
import IconUser from "@/assets/images/user.svg";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import { Progress } from "@/components/progress";
// import { CardPanel, Left, Status, UserInfo } from "./style";

export const CardLeadership = ({ item, id }) => {
  const navigate = useNavigate();
  const baseURL = import.meta.env.VITE_API_BASE_URL;

  return (
    <CardPanel onClick={() => navigate(`staff/${item.id}`)}>
      <Left>
        <Avatar
          src={item?.avatar ? baseURL + item?.avatar : null}
          alt="user"
          className="avatar"
        />
        <UserInfo>
          <Badge className="badge">
            {item?.organization ? item?.organization + "," : null}
            {item?.organization && <br />}
            {item?.position}
          </Badge>
          <h3>{item?.fullname}</h3>
          <Status>
            <div className="status-left">
              <p>
                <span style={{ whiteSpace: "nowrap" }}>EMSK soni</span>
                <span className="line"></span>
                <span className="status-info">{item?.efficiency?.kpi_all}</span>
              </p>
              <p>
                <span>Bajarildi</span>
                <span className="line"></span>
                <span className="status-success">
                  {item?.efficiency?.kpi_done}
                </span>
              </p>
            </div>
            {/* <div className="status-right">
              <p>
                <span>Bajarilmoqda</span>
                <span className="line"></span>
                <span className="status-warning">
                  {item?.efficiency?.kpi_doing}
                </span>
              </p>
              <p>
                <span>Kechiktirilgan</span>
                <span className="line"></span>
                <span className="status-accent">
                  {item?.efficiency?.kpi_late}
                </span>
              </p>
            </div> */}
          </Status>
        </UserInfo>
      </Left>
      <Right>
        <h3>Bajarilmagan</h3>
        <h2>{item?.efficiency?.kpi_fail}</h2>
        <PText
          color={
            item?.efficiency?.percentage >= 100
              ? "#1ca75d"
              : item?.efficiency?.percentage > 84.99
              ? "#31db31"
              : item?.efficiency?.percentage > 69.99
              ? "#ca7729"
              : "#c5d11a"
          }
        >
          {item?.efficiency?.percentage >= 100
            ? "a'lo"
            : item?.efficiency?.percentage > 84.99
            ? "yaxshi"
            : item?.efficiency?.percentage > 69.99
            ? "qoniqarli"
            : "qoniqarsiz"}
        </PText>
        <Progress
          value={item?.efficiency?.percentage}
          color={
            item?.efficiency?.percentage >= 100
              ? "#1ca75d"
              : item?.efficiency?.percentage > 84.99
              ? "#31db31"
              : item?.efficiency?.percentage > 69.99
              ? "#ca7729"
              : "#c5d11a"
          }
        />
      </Right>
    </CardPanel>
  );
};

CardLeadership.propTypes = {
  id: PropTypes.number,
};
