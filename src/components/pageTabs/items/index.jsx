import { NavLink } from "react-router-dom";

export default function PageItems({ data }) {
  return (
    <>
      {data?.map((item, index) => (
        <NavLink
          key={index}
          to={item.href}
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "active" : ""
          }
          style={{ pointerEvents: item.href.length > 3 ? "auto" : "none" }}
        >
          {item.label}
        </NavLink>
      ))}
    </>
  );
}
