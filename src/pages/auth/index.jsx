import {
  AuthLogo,
  Form,
  LoginLeft,
  LoginRight,
  Wrapper,
} from "@/pages/auth/style";
import AuthImg from "assets/authImg.svg?react";
import LogoIcon from "@/assets/logo.svg?react";
import { Input } from "@/components/input";
import { InputPassword } from "@/components/input-password";
import { useLogin } from "@/pages/auth/useLogin";
import { Button, Grid, LoadingOverlay } from "@mantine/core";
import { useViewportSize } from "@mantine/hooks";

export default function Auth() {
  const { width } = useViewportSize();
  const { form: {handleSubmit, control},  onSubmit, isLoading } = useLogin();

  return (
    <Wrapper>
      <Grid gutter={40}>
        <Grid.Col
          span={{ base: 12, md: width < 1000 ? 12 : 5, lg: 3, xl: 2.5 }}
        >
          <LoginLeft>
            <AuthLogo>
              <LogoIcon />
            </AuthLogo>
            <div className="wrap-card">
              <Form onSubmit={handleSubmit(onSubmit)}>
                <Input
                  control={control}
                  name="username"
                  placeholder="Login"
                  label="Login"
                  className="input-login"
                />
                <InputPassword
                  control={control}
                  name="password"
                  placeholder="Parol"
                  label="Parol"
                  className="input-password"
                />
                <Button
                  variant="filled"
                  className="login-btn"
                  loading={isLoading}
                  type="submit"
                >
                  Kirish
                </Button>
              </Form>
            </div>
          </LoginLeft>
        </Grid.Col>
        {width > 999 && (
          <Grid.Col span={{ base: 12, md: 7, lg: 9, xl: 9.5 }}>
            <LoginRight>
              <AuthImg />
            </LoginRight>
          </Grid.Col>
        )}
      </Grid>
      <LoadingOverlay
        visible={isLoading}
        zIndex={1000}
        loaderProps={{
          color: "var(--background-surface-success-accent)",
        }}
        overlayProps={{
          radius: "sm",
          blur: 2,
        }}
      />
    </Wrapper>
  );
}
