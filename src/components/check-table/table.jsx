import { Fragment, useState } from "react";
import PropTypes from "prop-types";
import { Table, TableRow, TableWrapper, Tbody, Thead } from "@/styles/style";

export const CustomCheckTable = ({ columns = [], data = [] }) => {
  const [expandedRows, setExpandedRows] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);

  const toggleRow = (rowId, isDoubleClick) => {
    // Check for double-click and prevent toggling the row
    if (isDoubleClick) {
      return;
    }

    setExpandedRows((prevExpandedRows) => {
      if (prevExpandedRows.includes(rowId)) {
        return prevExpandedRows.filter((id) => id !== rowId);
      } else {
        return [...prevExpandedRows, rowId];
      }
    });

    // If the row is expanded, set all children checkboxes to true
    if (!expandedRows.includes(rowId)) {
      const childrenIds =
        data
          .find((item) => item.id === rowId)
          ?.children?.map((child) => child.id) || [];
      setSelectedRows((prevSelectedRows) => [
        ...prevSelectedRows,
        rowId,
        ...childrenIds,
      ]);
    }
  };

  const toggleCheckbox = (rowId) => {
    const isMainParentRow = data.some(
      (item) => item.id === rowId && item.children?.length > 0
    );

    setSelectedRows((prevSelectedRows) => {
      if (prevSelectedRows.includes(rowId)) {
        return prevSelectedRows.filter((id) => id !== rowId);
      } else {
        return [...prevSelectedRows, rowId];
      }
    });
    if (isMainParentRow) {
      const childrenIds =
        data
          .find((item) => item.id === rowId)
          ?.children?.map((child) => child.id) || [];
      setSelectedRows((prevSelectedRows) => [
        ...prevSelectedRows,
        ...childrenIds,
      ]);
    }
  };

  const toggleAllCheckboxes = () => {
    const allRowIds = data.flatMap((item) => [
      item.id,
      ...(item.children?.map((child) => child.id) || []),
    ]);
    const allSelected = allRowIds.every((id) => selectedRows.includes(id));
    if (allSelected) {
      setSelectedRows([]);
    } else {
      setSelectedRows(allRowIds);
    }
  };

  return (
    <TableWrapper>
      <Table>
        <Thead>
          <TableRow>
            <th>
              <input
                type="checkbox"
                checked={
                  data.length > 0 &&
                  selectedRows.length ===
                    data.length +
                      data.reduce(
                        (acc, item) =>
                          acc + (item.children ? item.children.length : 0),
                        0
                      )
                }
                onChange={toggleAllCheckboxes}
              />
            </th>
            {columns.map(({ id, name }) => {
              return <th key={id}>{name}</th>;
            })}
          </TableRow>
        </Thead>
        <Tbody>
          {data.map((item) => (
            <Fragment key={item.id}>
              <TableRow
                onClick={() => toggleRow(item.id, false)}
                onDoubleClick={() => toggleRow(item.id, true)}
                style={{ cursor: "pointer" }}
              >
                <td>
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(item.id)}
                    onChange={() => toggleCheckbox(item.id)}
                  />
                </td>
                {columns.map((column) => (
                  <td key={`${item.id}-${column.id}`}>
                    {item[column.accessorKey]}
                  </td>
                ))}
              </TableRow>
              {expandedRows.includes(item.id) &&
                item.children?.length > 0 &&
                item.children.map((v) => (
                  <TableRow
                    key={`${v.id}-child`}
                    className={`tablerow-child ${
                      expandedRows.includes(item.id) ? "expand" : "collapse"
                    }`}
                  >
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(v.id)}
                        onChange={() => toggleCheckbox(v.id)}
                      />
                    </td>
                    {columns.map((column) => (
                      <td key={`${v.id}-${column.id}`}>
                        {v[column.accessorKey]}
                      </td>
                    ))}
                  </TableRow>
                ))}
            </Fragment>
          ))}
        </Tbody>
      </Table>
    </TableWrapper>
  );
};

CustomCheckTable.propTypes = {
  data: PropTypes.array,
  columns: PropTypes.array,
};
