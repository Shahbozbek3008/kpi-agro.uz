import { Modal } from "@mantine/core";
import PropTypes from "prop-types";

export const CustomModal = ({ opened, close, children, title }) => {
  return (
    <Modal
      opened={opened}
      onClose={close}
      title={title}
      centered
      size={"auto"}
      radius={"lg"}
      padding={24}
      styles={{
        close: {
          border: "none",
          outline: "none",
        },
      }}
    >
      {children}
    </Modal>
  );
};

CustomModal.propTypes = {
  opened: PropTypes.bool,
  close: PropTypes.func,
  children: PropTypes.any,
  title: PropTypes.string,
};
