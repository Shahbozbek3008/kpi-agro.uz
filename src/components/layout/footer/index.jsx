import { Container, Wrapper } from "@/styles/style";
import { FooterWrapper } from "./footer";
import { Link } from "react-router-dom";
import IconFooterLogo from "@/assets/icons/footer/footer-logo.svg?react";
import IconFooterCall from "@/assets/icons/footer/call.svg?react";
import IconFooterLogoDigit from "@/assets/icons/footer/logo-digit.svg?react";
import IconFooterLogoQish from "@/assets/icons/footer/logo-qish.svg?react";

export default function FooterComponent() {
  return (
    <FooterWrapper>
      <Container>
        <div className="inner">
          <div className="left">
            <div className="logoWrap">
              <Link to={"/dashboard/ministry"}>
                <IconFooterLogo />
              </Link>
              <p>© 2024 KPI AGRO </p>
            </div>
            <div className="support">
              <h6>Texnik qo‘llab-quvvatlash</h6>
              <a href="tel:+998 71 206 70 07">
                <IconFooterCall />
                +998 71 206 70 07
              </a>
            </div>
          </div>
          <div className="right">
            <IconFooterLogoQish />
            <IconFooterLogoDigit />
          </div>
        </div>
      </Container>
    </FooterWrapper>
  );
}
