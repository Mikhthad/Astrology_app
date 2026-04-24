import { useEffect, useState } from "react";
import API from "../../api/api";
import './AdminNotifications.css'

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [error, setError] = useState("");

  const fetchNotifications = async () => {
    try {
      const res = await API.get("admin/notifications/");
      setNotifications(res.data);
    } catch (err) {
      setError("Failed to load notifications");
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this notification?")) return;

    try {
      await API.delete(`admin/notifications/delete/${id}/`);
      fetchNotifications();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="admin-notif-container">
      <h2 className="admin-notif-title">🔔 Notifications</h2>

      {error && <p className="admin-notif-error">{error}</p>}

      <table className="admin-notif-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Title</th>
            <th>Message</th>
            <th>Read</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {notifications.map((notif) => (
            <tr key={notif.id}>
              <td>{notif.id}</td>
              <td>{notif.user?.username}</td>
              <td>{notif.title}</td>
              <td>{notif.message}</td>
              <td className={notif.is_read ? "read" : "unread"}>
                {notif.is_read ? "Yes" : "No"}
              </td>
              <td>{notif.created_at}</td>
              <td>
                <button className="btn-delete" onClick={() => handleDelete(notif.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Notifications;