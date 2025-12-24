import styled from "@emotion/styled";

export const TableRowSub = styled("tr")`
  border-bottom: 1px solid var(--border-action-normal);
  padding: 10px;
  transition: max-height 0.3s ease, opacity 0.3s ease;
  background: var(--background-surface-neutral, #f7f7f8);
`;
export const Tr = styled.tr`
  background: var(--background-surface-info, #f0f4fe);
  .create-btn {
    padding: 0;
    height: auto;
    font-size: 14px;
    font-weight: 400;
  }
`;

export const UploadButton = styled.button`
  display: flex;
  gap: 10px;
  align-items: center;
  white-space: nowrap;
  background: none;
  color: var(--text-base-secondary, rgba(15, 19, 36, 0.6));
  font-family: "Inter";
  font-size: 14px;
  font-weight: 400;
  border: none;
  padding: 3px;
  line-height: 20px; /* 142.857% */
  letter-spacing: -0.07px;
  cursor: pointer;
  border-radius: 8px;
  &:hover {
    box-shadow: 0px 10px 10px 10px rgba(20, 21, 26, 0.05);
  }
`;
