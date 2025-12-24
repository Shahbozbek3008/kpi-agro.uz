import { ROUTES } from "@/constants/routes";
import React from "react";
import { NavLink } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { getUser } from "@/utils/user";
const data = [
  {
    href: `/${ROUTES.DASHBOARD}/${ROUTES.MAIN}`,
    icon: "",
    label: "KPI doska",
    permissions: ["ADMIN", "READ"],
  },
  {
    href: `/${ROUTES.ADD_KPI}/${ROUTES.MAIN}`,
    icon: "",
    label: "Vazifani qo‘shish",
    permissions: ["ADMIN"],
  },
  {
    href: `/${ROUTES.REPORTS}/${ROUTES.MAIN}`,
    icon: "",
    label: "Hisobot",
    permissions: ["ADMIN", "READ"],
  },
  {
    href: `/${ROUTES.USERS}/${ROUTES.MAIN}`,
    icon: "",
    label: "Foydalanuvchi qo‘shish",
    permissions: ["ADMIN"],
  },
  {
    href: `/estimate/${ROUTES.MAIN}`,
    icon: "",
    label: "Vazifani baxolash",
    permissions: ["ADMIN"],
  },
  {
    href: "/e-ijro",
    icon: "",
    label: "E-Ijro",
    permissions: ["ADMIN", "READ"],
  },
  {
    href: "/present-agro",
    icon: "",
    label: "Present agro",
    permissions: ["ADMIN", "READ"],
  },
];

export default function NavItem() {
  const user = getUser();
  let decoded = null;
  if (user.token) {
    decoded = jwtDecode(user?.token);
  }

  return (
    <>
      {data
        ?.filter((item) => item?.permissions?.includes(decoded?.group))
        ?.map((item, index) => (
          <NavLink
            key={index}
            to={item.href}
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "active" : ""
            }
          >
            {item.label}
          </NavLink>
        ))}
    </>
  );
}
