import { Navigate } from "react-router-dom";

export const HocPrivate = ({ children }) => {
  if (!localStorage.getItem("user")) {
    return <Navigate to="/" />;
  }

  return <>{children}</>;
};
