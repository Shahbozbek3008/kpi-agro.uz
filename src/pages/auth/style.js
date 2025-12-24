import styled from "@emotion/styled";

export const Wrapper = styled.div`
  height: 100vh;
  padding: 40px;
`;

export const LoginLeft = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  @media (max-width: 1000px) {
    align-items: center;
  }

  .wrap-card {
    width: 100%;
    display: flex;
    align-items: center;
    height: calc(100vh - 80px);
    @media (min-width: 500px) and (max-width: 999px) {
      width: 60%;
    }
  }
`;
export const AuthLogo = styled.div`
  position: absolute;
`;

export const LoginRight = styled.div`
  display: flex;
  width: 100%;
  height: calc(100vh - 80px);

  svg {
    height: calc(100vh - 80px);
    @media (min-width: 1440px) {
      width: 100%;
    }
  }
`;
export const Form = styled("form")`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-block: auto;

  .submit-btn {
    align-self: center;
    width: max-content;
    padding: 12px 24px;
    border-radius: 12px;
    font-size: 14px;

    &:active {
      transform: translateY(1.2px);
    }
  }
  .login-btn {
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
  }
`;
