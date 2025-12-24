import styled from "@emotion/styled";

export const Content = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding-bottom: 30px;
`;
export const ButtonWrap = styled.div`
  /* margin-left: auto; */
  display: flex;
  align-items: center;
  justify-content: space-between;
  .create-btn {
    display: inline-flex;
    font-family: "Inter";
    font-size: 16px;
    font-weight: 500;
    /* margin-left: auto; */
    border-radius: 12px;
    padding: 12px 16px;
    justify-content: center;
    align-items: center;
    gap: 4px;
    height: auto;
  }
`;

export const H3 = styled.h3`
  width: 100%;
  font-size: 18px;
  font-weight: 700;
  color: var(--text-base-primary);
`;
