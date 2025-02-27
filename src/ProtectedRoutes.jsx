import { Navigate, Outlet } from "react-router";

const ProtectedRoute = () => {
  const token = localStorage.getItem("token"); // Get token from storage

  return token ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
