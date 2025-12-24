import React from "react";
import { Outlet } from "react-router-dom";
import { MainContainer, RootLayoutWrapper, WrapLoader } from "../style";
import Auth from "pages/auth";
import { Loader } from "@mantine/core";
import { Suspense } from "react";

function AuthLayout() {

  return (
    <RootLayoutWrapper>
      <MainContainer>
        <Auth>
          <Suspense
            fallback={
              <WrapLoader>
                <Loader variant="bars" />
              </WrapLoader>
            }
          >
            <Outlet />
          </Suspense>
        </Auth>
      </MainContainer>
    </RootLayoutWrapper>
  );
}

export default AuthLayout;
