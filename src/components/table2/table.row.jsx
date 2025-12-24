import { TableRow } from "@/styles/style";
import { FormProvider, useForm } from "react-hook-form";

export const Tablerow = ({
  className,
  columns = [],
  toggleRow,
  item,
  index,
}) => {
  const form = useForm();

  return (
    <TableRow
      onClick={() => toggleRow(item.id) ?? null}
      className={className ?? ""}
      style={{ cursor: "pointer" }}
    >
      <FormProvider {...form}>
        {columns.map(({ id, accessorKey, icon, render }) => (
          <td key={`${item.id}-${id}`}>
            {icon ? render(item, index + 1) : item[accessorKey]}
          </td>
        ))}
      </FormProvider>
    </TableRow>
  );
};
