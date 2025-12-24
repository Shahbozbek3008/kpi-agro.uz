import React, { Fragment } from "react";
import PropTypes from "prop-types";
import { Table, TableRow, TableWrapper, Tbody, Thead } from "@/styles/style";
import { Empty } from "../empty";
import { Spinner } from "../spinner";
import { FormProvider } from "react-hook-form";
import { Tablerow } from "./table.row";

export const TableWithForm = ({ columns = [], data = [], loading, totals }) => {
  const [expandedRows, setExpandedRows] = React.useState([]);

  const toggleRow = (rowId) => {
    setExpandedRows((prevExpandedRows) => {
      if (prevExpandedRows.includes(rowId)) {
        return prevExpandedRows.filter((id) => id !== rowId);
      } else {
        return [...prevExpandedRows, rowId];
      }
    });
  };


  if (loading) {
    return <Spinner isLoading={loading} />;
  }

  return (
    <TableWrapper>
      <Table>
        <Thead>
          <TableRow>
            {columns.map(({ id, name }) => (
              <th key={id}>{name}</th>
            ))}
          </TableRow>
        </Thead>
        <Tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>
                <Empty />
              </td>
            </tr>
          ) : (
            <>
              {data.map((item, index) => (
                <Fragment key={item.id}>
                  <Tablerow
                    columns={columns}
                    toggleRow={toggleRow}
                    item={item}
                    index={index}
                  />
                  {expandedRows.includes(item.id) &&
                    item.children?.length > 0 &&
                    item.children.map((child, i) => (
                      <Tablerow
                        key={`${child.id}-child`}
                        className="tablerow-child"
                        columns={columns}
                        item={child}
                        index={i}
                      />
                    ))}
                </Fragment>
              ))}
              {totals && (
                <TableRow style={{ cursor: "pointer" }}>
                  {columns.map(({ id, accessorKey, icon }) => (
                    <td key={`${id}`}>
                      {accessorKey === "name"
                        ? "Jami:"
                        : totals[accessorKey]?.toFixed(2)}
                    </td>
                  ))}
                </TableRow>
              )}
            </>
          )}
        </Tbody>
      </Table>
    </TableWrapper>
  );
};

TableWithForm.propTypes = {
  data: PropTypes.array,
  columns: PropTypes.array,
  loading: PropTypes.bool,
};
