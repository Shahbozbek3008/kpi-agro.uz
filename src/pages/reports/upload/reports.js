import styled from "@emotion/styled";

export const ReportsWrapper = styled.div`
  width: 100%;
  .wrapSelect {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
    @media (max-width: 991px) {
      flex-direction: column;
      gap: 30px;
    }
    form {
      display: flex;
      align-items: center;
      gap: 30px;
      @media (max-width: 991px) {
        width: 100%;
        flex-direction: column;
        & > div {
          width: 60%;
        }
      }
      @media (max-width: 600px) {
        width: 100%;
        flex-direction: column;
        & > div {
          width: 100%;
        }
      }
    }
    button {
      @media (max-width: 991px) {
        width: 60%;
      }
      @media (max-width: 600px) {
        width: 100%;
      }
    }
  }
`;
