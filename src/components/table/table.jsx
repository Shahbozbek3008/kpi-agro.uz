import React, { Fragment } from "react";
import PropTypes from "prop-types";
import { Table, TableRow, TableWrapper, Tbody, Thead } from "@/styles/style";
import { Empty } from "../empty";
import { Spinner } from "../spinner";

export const CustomTable = ({ columns = [], data = [], loading, totals }) => {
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
                  <TableRow
                    onClick={() => toggleRow(item.id)}
                    style={{ cursor: "pointer" }}
                  >
                    {columns.map(({ id, accessorKey, icon, render }) => (
                      <td key={`${item.id}-${id}`}>
                        {icon ? render(item, index + 1) : item[accessorKey]}
                      </td>
                    ))}
                  </TableRow>
                  {expandedRows.includes(item.id) &&
                    item.children?.length > 0 &&
                    item.children.map((child, i) => (
                      <TableRow
                        key={`${child.id}-child`}
                        className={`tablerow-child ${
                          expandedRows.includes(item.id) ? "expand" : "collapse"
                        }`}
                      >
                        {columns.map(({ id, accessorKey, icon, render }) => (
                          <td key={`${child.id}-${id}`}>
                            {icon ? render(child, i + 1) : child[accessorKey]}
                          </td>
                        ))}
                      </TableRow>
                    ))}
                </Fragment>
              ))}
              {totals && (
                <TableRow style={{ cursor: "pointer" }}>
                  {columns.map(({ id, accessorKey, icon, render }) => (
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

CustomTable.propTypes = {
  data: PropTypes.array,
  columns: PropTypes.array,
  loading: PropTypes.bool,
};
