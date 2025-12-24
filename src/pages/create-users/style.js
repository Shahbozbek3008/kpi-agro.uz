import styled from "@emotion/styled";

export const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 30px;

  .create-btn {
    display: inline-flex;
    font-family: "Inter";
    font-size: 16px;
    font-weight: 500;
    margin-left: auto;
    border-radius: 12px;
    padding: 12px 16px;
    justify-content: center;
    align-items: center;
    gap: 4px;
    height: auto;
  }
`;
export const Wrapper = styled.div`
display: flex;
align-items: center;
justify-content: space-between;
gap: 30px;
`

export const H3 = styled.h3`
  font-family: "Inter";
  font-size: 20px;
  font-weight: 700;
  color: #000;
`;
