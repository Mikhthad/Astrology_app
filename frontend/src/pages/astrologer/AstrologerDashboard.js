import { useNavigate } from "react-router-dom";
import './AstrologerDashboard.css'

const AstrologerDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user_type");

    navigate("/login");
  };

  return (
    <div className="astro-container">
      <h1 className="astro-title">🔮 Astrologer Dashboard</h1>

      <div className="astro-buttons">

        <button className="astro-card" onClick={() => navigate("/astrologer/profile")}>
          <div className="astro-icon">👤</div>
          My Profile
        </button>

        <button className="astro-card" onClick={() => navigate("/astrologer/bookings")}>
          <div className="astro-icon">📅</div>
          My Bookings
        </button>

        <button className="astro-card" onClick={() => navigate("/astrologer/payments")}>
          <div className="astro-icon">💰</div>
          My Earnings
        </button>

        <button className="astro-card" onClick={() => navigate("/astrologer/notifications")}>
          <div className="astro-icon">🔔</div>
          Notifications
        </button>
      </div>

      <button className="astro-logout" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default AstrologerDashboard;