import { useNavigate } from "react-router-dom";
import './AdminDashboard.css'

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user_type");

    navigate("/login");
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">⚙️ Admin Dashboard</h1>

      <div className="admin-cards">

        <button className="admin-card" onClick={() => navigate("/admin/users")}>
          <div className="admin-icon">👥</div>
          Manage Users
        </button>

        <button className="admin-card" onClick={() => navigate("/admin/astrologers")}>
          <div className="admin-icon">🔮</div>
          Manage Astrologers
        </button>

        <button className="admin-card" onClick={() => navigate("/admin/bookings")}>
          <div className="admin-icon">📅</div>
          Manage Bookings
        </button>

        <button className="admin-card" onClick={() => navigate("/admin/payments")}>
          <div className="admin-icon">💳</div>
          Manage Payments
        </button>

        <button className="admin-card" onClick={() => navigate("/admin/notifications")}>
          <div className="admin-icon">🔔</div>
          Manage Notifications
        </button>

      </div>

      <button className="admin-logout" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default AdminDashboard;