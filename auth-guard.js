import { Navigate, Outlet } from "react-router-dom";
import { getAuthToken } from "../services/auth";

export const AuthGuard = () => {
  const { token } = getAuthToken();
  return <>{token ? <Outlet /> : <Navigate to={'/login'} />}</>
};