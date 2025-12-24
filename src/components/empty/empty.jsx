import { Text, Wrapper } from "./style";
import PropTypes from "prop-types";
import IconInfo from "@/assets/icons/info.svg?react";

export const Empty = ({ message = "Ma'lumot mavjud emas!", className }) => {
  return (
    <Wrapper>
      <IconInfo />
      <Text className={className}>{message}</Text>
    </Wrapper>
  );
};

Empty.propTypes = {
  message: PropTypes.string,
  className: PropTypes.string,
};
