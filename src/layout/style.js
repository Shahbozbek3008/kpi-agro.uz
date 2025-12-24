import styled from "@emotion/styled";

export const RootLayoutWrapper = styled.div`
  display: flex;
  height: 100%;
  flex-grow: 1;
`;

export const WrapLoader = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 80px);
`;

export const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;

  &::-webkit-scrollbar {
    display: none !important;
  }

  &::-webkit-scrollbar-thumb {
    display: none !important;
  }

  &::-webkit-scrollbar-track {
    display: none !important;
  }
`;
export const RootWrap = styled.div`
  flex-grow: 1;
  display: flex;
`;
