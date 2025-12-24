/* eslint-disable react/prop-types */
import { TableRow, Thead } from "@/styles/style";

export default function THead({ columns = [] }) {
  return (
    <Thead>
      <TableRow>
        {columns.map(({ id, name }) => (
          <th key={id}>{name}</th>
        ))}
      </TableRow>
    </Thead>
  );
}
