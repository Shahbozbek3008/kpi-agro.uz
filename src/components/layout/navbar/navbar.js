import styled from "@emotion/styled";

export const NavbarWrapper = styled.header`
  padding: 24px 0;
  background-color: var(--background-surface-default);
  box-shadow: 0px 3px 6px -2px rgba(20, 21, 26, 0.05),
    0px 10px 16px -3px rgba(20, 21, 26, 0.08);
  .inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 48px;
    @media (max-width: 1200px) {
      gap: 30px;
    }
    .logo {
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .itemWrap {
      display: flex;
      align-items: center;
      gap: 24px;
      width: 100%;
      a {
        color: var(--text-base-secondary, rgba(15, 19, 36, 0.6));
        text-align: center;
        font-size: 14px;
        font-weight: 500;
        line-height: 20px;
        letter-spacing: -0.07px;
        text-decoration: none;
        color: var(--text-base-secondary);
        &.active {
          color: var(--text-status-success);
        }
      }
      @media(max-width: 860px){
        display: none;
      }
    }
    .searchWrap {
      input {
        width: 200px;
        @media (max-width: 1200px) {
          width: 200px;
        }
        @media(max-width: 500px){
          width: 120px;
        }
      }
      @media(max-width: 860px){
        margin-left: auto;
      }
    }
    .profel {
      display: flex;
      align-items: center;
      gap: 24px;
      @media (max-width: 1200px) {
        gap: 16px;
      }
      .bal {
        width: 32px;
        height: 32px;
        border-radius: 10px;
        display: flex;
        justify-content: center;
        align-items: center;
        background-color: var(--background-button-tertiary);
      }
      .hamburger-btn{
        display: none;
        @media(max-width: 860px){
          display: initial;
        }
      }
    }
  }
`;
