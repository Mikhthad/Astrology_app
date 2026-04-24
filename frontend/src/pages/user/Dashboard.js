import { useNavigate } from "react-router-dom";
import './Dashboard.css'

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user_type");

    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">User Dashboard</h1>

      <div className="dashboard-buttons">
        <button onClick={() => navigate("/profile")} className="dashboard-btn">
          <span className="icon">👤</span>
          My Profile
        </button>

        <button onClick={() => navigate("/horoscope")} className="dashboard-btn">
          <span className="icon">🔮</span>
          Horoscope
        </button>

        <button onClick={() => navigate("/booking")} className="dashboard-btn">
          <span className="icon">📅</span>
          Book Astrologer
        </button>

        <button onClick={() => navigate("/payments")} className="dashboard-btn">
          <span className="icon">💳</span>
          Payments
        </button>

        <button onClick={() => navigate("/notifications")} className="dashboard-btn">
          <span className="icon">🔔</span>
          Notifications
        </button>
      </div>

      <button onClick={handleLogout} className="logout-btn">
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
