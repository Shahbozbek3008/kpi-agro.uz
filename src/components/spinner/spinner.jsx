import { LoadingOverlay } from "@mantine/core";
import PropTypes from "prop-types";

export const Spinner = ({ isLoading }) => {
  return (
    <LoadingOverlay
      visible={isLoading}
      zIndex={1000}
      loaderProps={{
        color: "var(--background-surface-success-accent)",
      }}
      overlayProps={{
        radius: "sm",
        blur: 2,
      }}
    />
  );
};

Spinner.propTypes = {
  isLoading: PropTypes.bool,
};
