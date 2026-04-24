import { useEffect, useState } from "react";
import API from "../../api/api";
import './AdminBookings.css'

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      const res = await API.get("admin/bookings/");
      setBookings(res.data);
    } catch (err) {
      setError("Failed to load bookings");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this booking?")) return;

    try {
      await API.delete(`admin/bookings/delete/${id}/`);
      fetchBookings();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="admin-book-container">
      <h2 className="admin-book-title">📅 Bookings</h2>

      {error && <p className="admin-book-error">{error}</p>}

      <table className="admin-book-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Astrologer</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id}>
              <td>{booking.id}</td>
              <td>{booking.user?.username}</td>
              <td>{booking.astrologer?.user?.username}</td>
              <td>{booking.booking_date}</td>
              <td>{booking.booking_time}</td>
              <td className={`status ${booking.status}`}>
                {booking.status}
              </td>
              <td>
                <button className="btn-delete" onClick={() => handleDelete(booking.id)}>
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

export default Bookings;
