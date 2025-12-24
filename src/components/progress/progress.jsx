import { RingProgress, Text } from "@mantine/core";
import PropTypes from "prop-types";

export const Progress = (props) => {
  const { value = 50, color = "#26BD6C" } = props;
  return (
    <RingProgress
      size={58}
      thickness={3}
      sections={[{ value: value >= 0 ? value : 0, color: color }]}
      label={
        <Text c={color} fw={700} ta="center" style={{ fontSize: 10 }}>
          {value >= 0 ? value : 0}%
        </Text>
      }
    />
  );
};

Progress.propTypes = {
  value: PropTypes.number,
  color: PropTypes.string,
};
