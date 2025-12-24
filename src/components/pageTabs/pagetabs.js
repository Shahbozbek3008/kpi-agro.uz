import styled from "@emotion/styled";

export const PageWrapper = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 40px 0 30px;
  gap: 40px;
  @media (max-width: 500px) {
    flex-direction: column;
    align-items: center;
  }
  .itemWrap {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    /* row-gap: 12px; */
    column-gap: 30px;
    a {
      transition: all 0.3s;
      padding: 10px 0 14px 0;
      text-decoration: none;
      color: var(--text-base-secondary);
      text-align: center;
      font-size: 16px;
      font-weight: 500;
      line-height: 24px;
      letter-spacing: -0.16px;
      &.active {
        color: var(--text-base-primary);
        border-bottom: 2px solid var(--text-accent-purple-accent);
      }
    }
  }
`;
