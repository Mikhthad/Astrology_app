import { useEffect, useState } from "react";
import API from "../../api/api";
import './Booking.css'

const Booking = () => {
  const [astrologers, setAstrologers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedAstrologer, setSelectedAstrologer] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  const fetchAstrologers = async () => {
    try {
      const res = await API.get("astrologers/");
      setAstrologers(res.data);
    } catch (err) {
      setMessage("Failed to load astrologers");
    }
  };

  const fetchBookings = async () => {
    try {
      const res = await API.get("bookings/");
      setBookings(res.data);
    } catch (err) {
      setMessage("Failed to load bookings");
    }
  };

  useEffect(() => {
    fetchAstrologers();
    fetchBookings();
  }, []);

  const handleBooking = async () => {
    if (!selectedAstrologer || !date || !time) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      await API.post("bookings/create/", {
        astrologer: selectedAstrologer,
        booking_date: date,
        booking_time: time,
      });

      setMessage("Booking created successfully");
      fetchBookings();
    } catch (err) {
      setMessage("Booking failed");
    }
  };

  return (
    <div className="booking-container">
      <h2 className="booking-title">🔮 Book Astrologer</h2>

      {message && <p className="booking-message">{message}</p>}

      <div className="booking-form">
        <select value={selectedAstrologer} onChange={(e) => setSelectedAstrologer(e.target.value)}>
          <option value="">Select Astrologer</option>
          {astrologers.map((astro) => (
            <option key={astro.id} value={astro.id}>
              {astro.user?.username} - ₹{astro.price_per_session}
            </option>
          ))}
        </select>

        <input type="date" value={date} onChange={(e) => setDate(e.target.value)}/>

        <input type="time" value={time} onChange={(e) => setTime(e.target.value)}/>

        <button className="booking-btn" onClick={handleBooking}>
          Book
        </button>
      </div>

      <div className="booking-list">
        <h3>Your Bookings</h3>

        {bookings.length === 0 ? (
          <p>No bookings yet</p>
        ) : (
          bookings.map((b) => (
            <div className="booking-card" key={b.id}>
              <p>Astrologer: {b.astrologer?.user?.username}</p>
              <p>Date: {b.booking_date}</p>
              <p>Time: {b.booking_time}</p>
              <p className={`status ${b.status}`}>Status: {b.status}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Booking;