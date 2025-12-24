import { CustomModal } from "@/components/modal";
import { Title, WrapButtons } from "./style";
import PropTypes from "prop-types";
import { Button } from "@mantine/core";
import { useDelete } from "./useDelete";
import { Spinner } from "@/components/spinner";

export const Delete = ({ opened, close, id }) => {
  const { handleDelete, isLoading } = useDelete({ id, close });
  return (
    <CustomModal opened={opened} close={close} title="O'chirish">
      <Title>Rostdan ham siz ushbu foydalanuvchini o`chirmoqchimisiz?</Title>
      <WrapButtons mt={"lg"} justify="center">
        <Button onClick={close} className="delete-close-btn">
          Yo`q
        </Button>
        <Button className="delete-btn" onClick={handleDelete}>
          Ha
        </Button>
      </WrapButtons>
      {isLoading && <Spinner isLoading={isLoading} />}
    </CustomModal>
  );
};

Delete.propTypes = {
  opened: PropTypes.bool,
  close: PropTypes.func,
  id: PropTypes.any,
};
