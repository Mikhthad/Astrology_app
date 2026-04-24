import { useEffect, useState } from "react";
import API from "../../api/api";
import './AstroBookings.css'

const AstroBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");

  const fetchBookings = async () => {
    try {
      const res = await API.get("astrologer/bookings/");
      setBookings(res.data);
    } catch (err) {
      setMessage("Failed to load bookings");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await API.put(`astrologer/booking/update/${id}/`, {
        status: newStatus,
      });

      setMessage("Status updated");
      fetchBookings(); // refresh
    } catch (err) {
      setMessage("Update failed");
    }
  };

  return (
    <div className="astro-book-container">
      <h2 className="astro-book-title">📅 My Bookings</h2>

      {message && <p className="astro-book-message">{message}</p>}

      <div className="astro-book-list">
        {bookings.length === 0 ? (
          <p>No bookings assigned</p>
        ) : (
          bookings.map((b) => (
            <div className="astro-book-card" key={b.id}>
              <p className="astro-user">👤 {b.user?.username}</p>
              <p><strong>Date:</strong> {b.booking_date}</p>
              <p><strong>Time:</strong> {b.booking_time}</p>

              <div className="astro-status">
                <strong>Status:</strong>{" "}
                <select className={`status-${b.status}`} value={b.status} 
                  onChange={(e) => handleStatusChange(b.id, e.target.value)}>
                  <option value="PENDING">PENDING</option>
                  <option value="CONFIRMED">CONFIRMED</option>
                  <option value="COMPLETED">COMPLETED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AstroBookings;