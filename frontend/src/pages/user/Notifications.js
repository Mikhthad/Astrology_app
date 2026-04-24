import { useEffect, useState } from "react";
import API from "../../api/api";
import './Notifications.css'

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [message, setMessage] = useState("");

  const fetchNotifications = async () => {
    try {
      const res = await API.get("notifications/");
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
      fetchNotifications(); 
    } catch (err) {
      alert("Failed to mark as read");
    }
  };

  return (
    <div className="notif-container">
      <h2 className="notif-title">🔔 Notifications</h2>

      {message && <p className="notif-message">{message}</p>}

      <div className="notif-list">
        {notifications.length === 0 ? (
          <p>No notifications</p>
        ) : (
          notifications.map((notif) => (
            <div className="notif-card" key={notif.id}>
              <h4>{notif.title}</h4>
              <p>{notif.message}</p>

              <p className={`notif-status ${ notif.is_read ? "read" : "unread"}`}>
                Status: {notif.is_read ? "Read" : "Unread"}
              </p>

              {!notif.is_read && (
                <button className="notif-btn" onClick={() => handleMarkRead(notif.id)}>
                  Mark as Read
                </button>
              )}

              <hr />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;