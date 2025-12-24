import styled from "@emotion/styled";
import { Group } from "@mantine/core";

export const Title = styled("h2")`
  font-weight: 500;
  font-size: 18px;
  width: 80%;
  text-align: center;
  margin: auto;
`;

export const WrapButtons = styled(Group)`
  button {
    border-radius: 12px;
    background: var(--background-surface-success-accent);
    box-shadow: 0px 1px 2px 0px rgba(20, 21, 26, 0.05);
    min-width: 128px;
    height: 48px;
    &.delete-close-btn {
      background-color: var(--text-status-destructive);
    }
  }
`;
