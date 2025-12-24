import styled from "@emotion/styled";
import { allColors } from "./colors";

export const Wrapper = styled.div`
  width: 100%;
`;
export const H1 = styled.h1`
  font-family: "Inter", sans-serif;
  font-size: 24px;
  font-weight: 600;
  line-height: 32px;
  letter-spacing: 0em;
  text-align: center;
  color: ${allColors.shriftColor};
`;

export const H3 = styled.h3`
  font-family: "Inter", sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  letter-spacing: 0em;
  color: ${allColors.shriftColor};
`;

export const Cards = styled.div`
  box-sizing: border-box;
  background-color: ${allColors.whiteColor};
  border-radius: 16px;
  padding: 24px;
`;

export const HR = styled.hr`
  margin: 1rem 0;
  color: inherit;
  height: 1px;
  background-color: currentColor;
  border: 0;
  opacity: 0.25;
`;

export const Container = styled.div`
  padding: 0 40px;
  width: 100%;
  margin: 0 auto;

  @media (min-width: 1440px) {
    padding: 0;
    width: 1360px;
  }
  @media (max-width: 991px) {
    padding: 0 20px;
  }
`;

export const TableContainer = styled.div`
  width: 100%;
  box-sizing: border-box;
  overflow-x: auto;
`;

export const THead = styled.thead`
  min-width: 100%;
  color: #fff;
  font-size: 12px;
  box-sizing: border-box;
  background: #278be3;
  tr:first-of-type {
    font-size: 12px;
    line-height: 14px;
    font-weight: 600 !important;
    height: 40px;
  }
  tr:nth-of-type(2) {
    font-size: 11px;
    line-height: 13px;
    font-weight: 500 !important;
  }
  tr:nth-of-type(3) {
    font-size: 10px;
    line-height: 12px;
    font-weight: 400 !important;
  }
  tr:nth-of-type(4) {
    font-size: 9px;
    line-height: 11px;
    font-weight: 400 !important;
  }
  tr:first-of-type th:first-of-type {
    border-top-left-radius: 12px;
  }

  tr:first-of-type th:last-of-type {
    border-top-right-radius: 12px;
  }
`;

export const Th = styled("th")`
  border: 1px solid #fff;
  box-sizing: border-box;
  padding: 5px 8px;
  text-align: center;
  font-weight: inherit;
  font-size: inherit;
  position: relative;
  .table-title {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .table-ball,
  .table-rating {
    color: black;
    position: absolute;
    width: 100%;
    height: 100%;
    font-size: 8px;
    top: -22px;
    left: 0;
    display: flex;
    justify-content: center;
  }

  span {
    font-weight: 400 !important;
    display: block;
    margin: 0;
    padding: 0;
    font-size: 10px;
    b {
      font-weight: 500 !important;
      font-size: 10px !important;
    }
  }
`;
export const TBody = styled.tbody`
  width: 100%;
  /* white-space: nowrap; */
  box-sizing: border-box;
  color: #1a1a1a;

  font-size: 11px;
  tr {
    background-color: #e9f5fe;
  }
  & td {
    font-weight: 400;
    font-size: inherit;
  }

  tr td {
    text-align: center;
    /* white-space: nowrap; */
    padding: 10px 8px;
    &.total {
      color: #f19033 !important;
      font-weight: 500;
    }
    border-left: 1px solid #fff;
    border-right: 1px solid #fff;
    border-bottom: 4px solid #fff;
    &.actions {
      svg {
        cursor: pointer;
        &:active {
          transform: translateY(0.7px);
        }
      }
    }
  }
  tr:first-of-type td {
    border-top: 4px solid #fff;
  }
  tr:last-of-type td {
    border-bottom: none;
  }
  tr:first-of-type td:first-of-type {
    min-width: auto;
    text-align: center !important;
  }

  tr:nth-of-type(even) {
    background-color: #e9f5fe !important;
  }

  tr:last-of-type td:first-of-type {
    border-bottom-left-radius: 12px;
  }

  tr:last-of-type td:last-of-type {
    border-bottom-right-radius: 12px;
  }
  .min-tr {
    .min-max {
      background-color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
  }
  .min-tr td {
    background-color: white;
    .min-max > div {
      padding: 2px;
      background: #ee7c7c;
      width: 46px;
      border-radius: 13px;
      display: flex;
      justify-content: center;
      align-items: center;
      color: #f5f5f5;
      font-family: "Inter", sans-serif;
      font-size: 10px;
      font-weight: 500;
      &:first-of-type {
        background: #45cf5d;
      }
    }
  }
  @media (max-width: 1400px) {
    & td {
      /* padding: 5px 8px; */
    }
  }
`;

export const TableWrapper = styled("div")`
  width: 100%;
  overflow-y: auto;
`;

export const Table = styled("table")`
  width: 100%;
  border-collapse: collapse;
`;
export const Thead = styled("thead")`
  th {
    padding: 10px;
    color: var(--text-base-primary);
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
    letter-spacing: -0.07px;
    text-align: left;
    white-space: nowrap;
    position: relative;
    text-align: center !important
  }
  tr {
    background: var(--background-surface-neutral);
  }
  tr th:not([colspan]):before {
    position: absolute;
    top: 50%;
    right: 0;
    width: 1px;
    height: 60%;
    background: var(--border-action-normal);
    border: 1px solid var(--border-action-normal);
    transform: rotate(90deg);
    transform: translateY(-50%);
    content: "";
  }
  tr th:last-child:not([colspan]):before {
    content: none;
  }
`;
export const Tbody = styled("tbody")`
  td {
    padding: 10px;
    color: var(--text-base-primary);
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
    letter-spacing: -0.07px;
  }
`;

export const TableRow = styled("tr")`
  border-bottom: 1px solid var(--border-action-normal);
  padding: 10px;
  transition: max-height 0.3s ease, opacity 0.3s ease;
  td {
    cursor: pointer;

  }
  .table-action {
    padding: 0;
    background-color: transparent;
    color: var(--text-base-secondary);
    font-family: Inter;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
    letter-spacing: -0.07px;
    &:hover {
      text-decoration-line: underline;
    }
  }

  &.tablerow-child {
    background-color: var(--background-surface-neutral);
    opacity: 0;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease, opacity 0.3s ease;
    &.expand {
      opacity: 1;
      max-height: 100px;
    }
    &.collapse {
      opacity: 0;
      max-height: 0;
    }
  }
  input {
    background-color: #fff;
  }
  input[type="checkbox"] {
    width: 16px;
    height: 16px;
    cursor: pointer;
    background-color: #002b4e !important;
    color: white;
  }
  input[type="checkbox"]:checked {
    accent-color: #26bd6c;
  }
  .textarea-css {
    min-width: 200px;
    &::-webkit-scrollbar {
      width: 4px;
    }
  }
`;

export const Content = styled("div")`
  padding-bottom: 30px;
`;
