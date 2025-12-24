import styled from "@emotion/styled";
import { Box } from "@mantine/core";

export const CustomBox = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 60px;
  padding: 16px;
  border-radius: 16px;
  border: 1px solid var(--border-action-normal);
  background: var(--background-surface-default);
  transition: all 0.3s;
  cursor: pointer;
  &:hover {
    border: 1px solid var(--text-status-info);
  }
`;

export const LeftBox = styled("div")`
  display: flex;
  gap: 16px;
  .avatar {
    img {
      height: auto;
    }
  }
`;
export const RightBox = styled("div")`
  .right-group {
    gap: 16px;
    align-items: flex-start;
  }
  p {
    display: flex;
    flex-direction: column;
    align-items: center;
    span {
      color: var(--text-status-info);
      font-size: 16px;
      font-style: normal;
      font-weight: 600;
      line-height: 24px;
      letter-spacing: -0.16px;
      &:nth-of-type(2) {
        color: var(--text-status-info, #4778f5);
        font-size: 36px;
        font-style: normal;
        font-weight: 600;
        line-height: 44px;
        letter-spacing: -0.648px;
      }
      &.status-warning {
        color: var(--text-status-destructive);
      }
      &.status-success {
        color: var(--text-status-success);
      }
    }
  }
`;
export const UserInfo = styled("div")`
  .badge {
    color: var(--text-accent-blue-inverted, #133a9a);
    text-align: center;
    font-family: "Inter", sans-serif;
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: 14px;
    text-transform: inherit;
    border-radius: 6px;
    background: var(--background-badge-blue);
    max-width: 200px;
    min-height: 35px;
    span {
      white-space: pre-wrap;
      text-align: left;
    }
  }

  h3 {
    color: var(--text-base-primary);
    font-size: 18px;
    font-style: normal;
    font-weight: 700;
    line-height: 26px;
    letter-spacing: -0.216px;
    margin-top: 10px;
    max-width: 300px;
    white-space: pre-wrap;
  }
`;
