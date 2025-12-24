import { Container } from "@/styles/style";
import PageItems from "./items";
import { PageWrapper } from "./pagetabs";
import { ROUTES } from "@/constants/routes";
import { useLocation } from "react-router-dom";

export default function PageTabsComponent() {
  const location = useLocation();
  const data = [
    {
      href: `/${location.pathname?.split("/")[1]}/${ROUTES.MAIN}`,
      icon: "",
      label: "Rahbariyat",
    },
    {
      href: `/${location.pathname?.split("/")[1]}/${ROUTES.DEPARTMENTS}`,
      icon: "",
      label: "Boshqarmalar",
    },
    {
      href: `/${location.pathname?.split("/")[1]}/${ROUTES.REGIONAL_DEPARTMENTS}`,
      icon: "",
      label: "Hududiy boshqarmalar",
    },
    {
      href: `/${location.pathname?.split("/")[1]}/${ROUTES.SYSTEM_ORGANIZATIONS}`,
      icon: "",
      label: "Tizim tashkilotlari",
    },
   
  ];
  return (
    <Container>
      <PageWrapper>
        <div className="itemWrap">
          <PageItems data={data} />
        </div>
      </PageWrapper>
    </Container>
  );
}
