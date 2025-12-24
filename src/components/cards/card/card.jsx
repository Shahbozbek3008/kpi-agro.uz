import { Avatar, Badge } from "@mantine/core";
import { CardPanel, Left, PText, Right, Status, UserInfo } from "./style";
import { Progress } from "../../progress";
import PropTypes from "prop-types";

const baseURL = import.meta.env.VITE_API_BASE_URL;

export const Card = ({ item }) => {
  return (
    <CardPanel>
      <Left>
        <Avatar
          src={item?.avatar ? baseURL + item?.avatar : null}
          alt="user"
          className="avatar"
        />
        <UserInfo>
          <Badge className="badge">
            {item?.organization ? item?.organization + "," : null} <br />
            {item?.position}
          </Badge>
          <h3>{item?.fullname}</h3>
          <Status>
            <div className="status-left">
              <p>
              <span style={{whiteSpace: 'nowrap'}}>EMSK soni</span>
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
        <div className="task-status">
          <h3>Bajarilmagan</h3>
          <h2>{item?.efficiency?.kpi_fail}</h2>
        </div>
        <div className="task-status">
          <PText
            color={
              item?.efficiency?.percentage >= 100
                ? "#1ca75d"
                : item?.efficiency?.percentage > 90.1
                ? "#31db31"
                : item?.efficiency?.percentage > 70.1
                ? "#ca7729"
                : item?.efficiency?.percentage > 51.1
                ? "#c5d11a"
                : "#e44136"
            }
          >
            {item?.efficiency?.percentage >= 100
              ? "a'lo"
              : item?.efficiency?.percentage > 90.1
              ? "yaxshi"
              : item?.efficiency?.percentage > 70.1
              ? "qoniqarli"
              : item?.efficiency?.percentage > 51.1
              ? "qoniqarsiz"
              : "salbiy"}
          </PText>
          <Progress
            value={item?.efficiency?.percentage}
            color={
              item?.efficiency?.percentage >= 100
                ? "#1ca75d"
                : item?.efficiency?.percentage > 90.1
                ? "#31db31"
                : item?.efficiency?.percentage > 70.1
                ? "#ca7729"
                : item?.efficiency?.percentage > 51.1
                ? "#c5d11a"
                : "#e44136"
            }
          />
        </div>
      </Right>
    </CardPanel>
  );
};

Card.propTypes = {
  item: PropTypes.any,
};
