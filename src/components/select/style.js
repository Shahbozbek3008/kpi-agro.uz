import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Select } from "@mantine/core";

export const FormGroupProvider = styled("div")``;

export const MantineSelect = styled(Select)`
  font-size: 14px;
  font-family: "Inter", sans-serif;
  font-weight: 500;
  width: 100%;
  color: var(--grey, #1a1a1a);
  input,
  input::placeholder,
  label {
    font-family: inherit;
    font-size: inherit;
    width: 100%;
  }
  input {
    
    border-radius: 0.5rem;
    color: inherit;
    font-feature-settings: "tnum" on, "lnum" on !important;
    /* &::placeholder {
      color: inherit;
    } */
  }
  input:disabled {
    background: #f5f5f5 !important;
    border-color: #dbdbdb;
    color: var(--grey, #1a1a1a);
  }
  label {
    margin-bottom: 0.25rem;
    color: inherit;
    font-weight: 600;
    line-height: 1.5;
  }
  ${(props) =>
    props.size === "xs" &&
    css`
      input {
        height: 32px;
        min-height: 30px;
        line-height: 30px;
      }
      label {
        font-size: 0.75rem;
      }
    `};
`;
