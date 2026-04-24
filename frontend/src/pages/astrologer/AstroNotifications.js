import { useEffect, useState } from "react";
import API from "../../api/api";
import './AstroNotifications.css'

const AstroNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [message, setMessage] = useState("");

  const fetchNotifications = async () => {
    try {
      const res = await API.get("astrologer/notifications/");
      setNotifications(res.data);
    } catch (err) {
      setMessage("Failed to load notifications");
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await API.put(`notifications/read/${id}/`);
      fetchNotifications(); // refresh
    } catch (err) {
      alert("Failed to update");
    }
  };

  return (
    <div className="astro-notif-container">
      <h2 className="astro-notif-title">🔔 Notifications</h2>

      {message && <p className="astro-notif-message">{message}</p>}

      <div className="astro-notif-list">
        {notifications.length === 0 ? (
          <p>No notifications</p>
        ) : (
          notifications.map((n) => (
            <div className="astro-notif-card" key={n.id}>
              <h4>{n.title}</h4>
              <p>{n.message}</p>

              <p className={`astro-notif-status ${n.is_read ? "status-read" : "status-unread"}`}>
                Status: {n.is_read ? "Read" : "Unread"}
              </p>

              {!n.is_read && (
                <button className="astro-notif-btn" onClick={() => handleMarkRead(n.id)}>
                  Mark as Read
                </button>
              )}

              <p className="astro-notif-date">{n.created_at}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AstroNotifications;