import { Container, H3, Wrapper } from "./style";
import { useDisclosure } from "@mantine/hooks";
import ModalComp from "./components/modal";
import TableComp from "./components/table";
import Button from "@/components/Button";
import { FaPlus } from "react-icons/fa6";
import { useList } from "./useList";

function Users() {
  const { row, users, setRow, columns, isLoading } = useList();
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <Container>
      <Wrapper>
        <H3>
        Foydalanuvchilar
      </H3>
      <Button
        backgroundcolor={"var(--background-surface-success-accent, #26BD6C)"}
        bordercolor={"var(--background-surface-success-accent, #26BD6C)"}
        text={"Foydalanuvchi qo‘shish"}
        textcolor={"#fff"}
        typebutton="button"
        onclickbutton={() => {
          open();
          setRow(null);
        }}
        // width={"200px"}
        className={"create-btn"}
        icon={<FaPlus />}
      />
      </Wrapper>
      

      <TableComp
        users={users}
        columns={columns}
        isLoading={isLoading}
        open={open}
        setRow={setRow}
      />
      <ModalComp
        opened={opened}
        onClose={close}
        title="Foydalanuvchi qo‘shish"
        row={row}
      />
    </Container>
  );
}

export default Users;
