import { Navigate, Outlet } from "react-router-dom";

const AdminRoute = () => {
  const token = localStorage.getItem("access_token");
  const userType = localStorage.getItem("user_type");

  if (!token) return <Navigate to="/login" />;

  return userType === "ADMIN" ? <Outlet /> : <Navigate to="/" />;
};

export default AdminRoute;