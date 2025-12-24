import { Avatar, Tooltip } from "@mantine/core";
import PropTypes from "prop-types";

const baseURL = import.meta.env.VITE_API_BASE_URL;

export const AvatarGroup = ({ images = [], onClick }) => {
  return (
    <Tooltip.Group openDelay={300} closeDelay={100}>
      <Avatar.Group spacing="sm" onClick={onClick}>
        {images?.slice(0,3)?.map(({ id, avatar, fullname }, index) => {

          return (
            <Tooltip key={index} label={fullname}>
              <Avatar src={baseURL + avatar} alt={fullname} radius="xl" />
            </Tooltip>
          );
        })}
        {images.length > 3 && <Avatar>+{images.length - 3}</Avatar>}
      </Avatar.Group>
    </Tooltip.Group>
  );
};

AvatarGroup.propTypes = {
  images: PropTypes.array,
  onClick: PropTypes.func,
};
