import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import {
  MainContainer,
  RootLayoutWrapper,
  RootWrap,
  WrapLoader,
} from "./style";
import { HocPrivate } from "./hoc";
import { Loader } from "@mantine/core";
import { Suspense } from "react";
import NavbarComponent from "@/components/layout/navbar";
import FooterComponent from "@/components/layout/footer";
import { Container } from "@/styles/style";
import PageTabsComponent from "@/components/pageTabs";

function RootLayout() {
  const { pathname } = useLocation();
  return (
    <HocPrivate>
      <RootLayoutWrapper>
        <MainContainer>
          <NavbarComponent />
          {!["/present-agro", "/e-ijro"].includes(pathname) && (
            <PageTabsComponent />
          )}

          <RootWrap>
            <Container>
              <Suspense
                fallback={
                  null
                  // <WrapLoader>
                  //   <Loader variant="bars" />
                  // </WrapLoader>
                }
              >
                <Outlet />
              </Suspense>
            </Container>
          </RootWrap>
          <FooterComponent />
        </MainContainer>
      </RootLayoutWrapper>
    </HocPrivate>
  );
}

export default RootLayout;
