import styled from "@emotion/styled";
import { Button } from "@mantine/core";

export const Content = styled("div")`
  padding: 30px 0;
  display: flex;
  flex-direction: column;
  gap: 30px;
  .estimate-btn {
    border-radius: 12px;
    min-width: 120px;
    background: var(--background-surface-success-accent);
    box-shadow: 0 1px 2px 0 rgba(20, 21, 26, 0.06),
      0 1px 3px 0 rgba(20, 21, 26, 0.1);
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: -0.07px;
    place-self: flex-end;
    &:disabled {
      opacity: 0.4;
      box-shadow: 0px 1px 2px 0px rgba(20, 21, 26, 0.05);
      color: #fff;
    }
  }
  .estimate-btn.save {
    background: var(--text-status-warning);
  }
`;

export const CheckButton = styled(Button)`
  background-color: transparent;
  &:disabled {
    opacity: 0.4;
  }
`;
