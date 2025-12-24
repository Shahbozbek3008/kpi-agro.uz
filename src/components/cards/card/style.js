import styled from "@emotion/styled";

export const CardPanel = styled("div")`
  border-radius: 16px;
  border: 1px solid var(--border-action-normal);
  background: var(--background-surface-default);
  box-shadow: 0 2px 4px -1px rgba(20, 21, 26, 0.06),
    0px 3px 6px -1px rgba(20, 21, 26, 0.08);
  min-height: 190px;
  padding: 16px;
  display: flex;
  //align-items: center;
  justify-content: space-between;
  /* cursor: pointer; */
  transition: all 0.3s;
  /* &:hover {
    border: 1px solid var(--text-status-info);
  } */
  position: relative;
`;

export const Left = styled("div")`
  width: 75%;
  display: flex;
  align-items: center;
  gap: 24px;

  .avatar {
    min-width: 120px;
    height: 120px;
    object-fit: contain;
    flex: none;
    img {
      height: 100%;
      object-position: top;
    }
  }
  @media(max-width: 670px){
    flex-direction: column;
    align-items: flex-start;
    .avatar{
      min-width: 64px;
      height: 64px;
    }
  }
`;
export const Right = styled("div")`
  width: 20%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding-left: 12px;
  border-left: 1px solid var(--border-action-normal);
  h3 {
    color: var(--text-status-destructive);
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 24px;
    letter-spacing: -0.16px;
  }
  h2 {
    color: var(--text-status-destructive);
    font-size: 36px;
    font-style: normal;
    font-weight: 700;
    line-height: 44px;
    letter-spacing: -0.648px;
  }
  .task-status{
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  @media(max-width: 670px){
    position: absolute;
    width: auto;
    flex-direction: row;
    gap: 8px;
    align-items: flex-start;
    border: none;
    top: 16px;
    right: 16px;
  }
`;

export const UserInfo = styled("div")`
  width: 80%;
  .badge {
    color: var(--text-accent-blue-inverted, #133a9a);
    /* text-align: center; */
    font-family: "Inter", sans-serif;
    font-size: 11px;
    font-style: normal;
    font-weight: 500;
    line-height: 14px;
    text-transform: inherit;
    border-radius: 6px;
    background: var(--background-badge-blue);
    height: auto;
    max-width: 300px;
    height: auto;
    white-space: pre-wrap;
    span {
      white-space: pre-wrap;
      text-align: left;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 4;
      -webkit-box-orient: vertical;
    }
  }
  h3 {
    color: var(--text-base-primary);
    font-family: "Inter", sans-serif;
    font-size: 18px;
    font-style: normal;
    font-weight: 700;
    line-height: 26px;
    letter-spacing: -0.216px;
    margin-top: 6px;
  }
`;

export const Status = styled("div")`
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 24px;
  width: 100%;
  .status-left,
  .status-right {
    width: 50%;
  }
  p {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    min-width: 100%;
    margin: 6px 0;
    span {
      color: var(--text-base-secondary, rgba(15, 19, 36, 0.6));
      text-align: center;
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: 20px;
      letter-spacing: -0.07px;
      &.line {
        padding-block: 7px;
        border-bottom: 1px dashed var(--border-base-neutral-subtle);
        height: 1px;
        width: 100%;
        margin-inline: 3px;
      }
      &.status-info {
        color: var(--text-status-info);
      }
      &.status-warning {
        color: var(--text-status-info);
      }
      &.status-success {
        color: var(--text-status-success);
      }
      &.status-accent {
        color: var(--text-accent-purple-accent);
      }
    }
  }
`;

export const PText = styled("h4")`
  color: ${(props)=> props?.color};
 
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 24px;
  letter-spacing: -0.16px;
  text-transform: uppercase;
`;
