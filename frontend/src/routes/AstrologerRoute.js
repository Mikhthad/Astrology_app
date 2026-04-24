import { Navigate, Outlet } from "react-router-dom";

const AstrologerRoute = () => {
  const token = localStorage.getItem("access_token");
  const userType = localStorage.getItem("user_type");

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (userType !== "ASTROLOGER") {
    return <Navigate to="/" />;
  }

  return <Outlet />;
};

export default AstrologerRoute;