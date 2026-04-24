import { useEffect, useState } from "react";
import API from "../../api/api";
import './AstroPayments.css'

const AstroPayments = () => {
  const [payments, setPayments] = useState([]);
  const [message, setMessage] = useState("");
  const [total, setTotal] = useState(0);

  const fetchPayments = async () => {
    try {
      const res = await API.get("astrologer/payments/");
      setPayments(res.data);

      const totalAmount = res.data
        .filter((p) => p.status === "SUCCESS")
        .reduce((sum, p) => sum + Number(p.amount), 0);

      setTotal(totalAmount);

    } catch (err) {
      setMessage("Failed to load payments");
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <div className="astro-pay-container">
      <h2 className="astro-pay-title">💰 My Earnings</h2>

      {message && <p className="astro-pay-message">{message}</p>}

      <div className="astro-total">
        Total Earnings: ₹{total}
      </div>

      <div className="astro-pay-list">
        {payments.length === 0 ? (
          <p>No payments found</p>
        ) : (
          payments.map((p) => (
            <div className="astro-pay-card" key={p.id}>
              <p className="astro-user">👤 {p.user?.username}</p>
              <p><strong>Booking ID:</strong> {p.booking?.id || "N/A"}</p>
              <p><strong>Amount:</strong> ₹{p.amount}</p>
              <p className={`astro-status status-${p.status}`}>
                Status: {p.status}
              </p>
              <p><strong>Transaction:</strong> {p.transaction_id || "N/A"}</p>
              <p className="astro-date">{p.created_at}</p>
              <hr />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AstroPayments;