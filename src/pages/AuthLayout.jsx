import { Outlet, Navigate } from "react-router-dom";
import useStore from "../store/userStore";

export default function AuthLayout() {
  const { isLoggedIn, isLoading } = useStore();

  if (isLoading) return null;
  if (isLoggedIn) return <Navigate to="/" replace />;

  return <Outlet />;
}