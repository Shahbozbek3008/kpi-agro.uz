/* eslint-disable react/prop-types */
import { Modal } from "@mantine/core";
import CreateForm from "./form";

export default function ModalComp({ opened, onClose, row }) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      size={"xl"}
      title="Foydalanuvchi qo‘shish"
      centered
      radius={12}
      padding={24}
    >
      <CreateForm onClose={onClose} row={row} />
    </Modal>
  );
}
