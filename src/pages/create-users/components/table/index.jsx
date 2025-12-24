/* eslint-disable react/prop-types */
import THead from "./THead";
import TBody from "./TBody";
import { Table, TableWrapper } from "@/styles/style";
import { Spinner } from "@/components/spinner";

export default function TableComp({ users, columns, isLoading, open, setRow }) {
  if (isLoading) {
    return <Spinner isLoading={isLoading} />;
  }
  return (
    <TableWrapper>
      <Table>
        <THead columns={columns} />
        <TBody data={users} columns={columns} open={open} setRow={setRow} />
      </Table>
    </TableWrapper>
  );
}
