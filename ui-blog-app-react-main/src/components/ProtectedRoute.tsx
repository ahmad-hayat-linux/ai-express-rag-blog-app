import { Navigate } from "react-router-dom";
import { getUser } from "../auth";
import { ROUTES } from "../constant";
import { ProtectedRouteProps } from "../types";

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const user = getUser();
  if (!user) return <Navigate to={ROUTES.LOGIN} replace />;
  return children;
};

export default ProtectedRoute;