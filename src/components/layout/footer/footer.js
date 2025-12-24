import styled from "@emotion/styled";

export const FooterWrapper = styled.footer`
  padding: 40px 0;
  background-color: var(--background-surface-neutral-subtle);
  .inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    @media (max-width: 991px) {
      flex-direction: column;
      justify-content: center;
      gap: 30px;
    }
    .left {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      justify-content: center;
      gap: 40px;
      @media (max-width: 500px) {
        flex-direction: column;
        gap: 20px;
      }
      .logoWrap {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 24px;
        @media (max-width: 500px) {
          flex-direction: column;
          gap: 20px;
        }
        a {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        p {
          color: var(--text-base-tertiary);
          text-align: center;
          font-size: 12px;
          font-weight: 500;
          line-height: 16px;
        }
      }
      .support {
        display: flex;
        flex-direction: column;
        gap: 10px;
        h6 {
          color: var(--text-base-primary);
          font-size: 11px;
          font-weight: 500;
          line-height: 18px;
        }
        a {
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--text-base-primary);
          font-size: 11px;
          font-weight: 500;
          line-height: 18px;
        }
      }
    }
    .right {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 20px;
    }
  }
`;
