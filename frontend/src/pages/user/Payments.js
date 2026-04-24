import { useEffect, useState } from "react";
import API from "../../api/api";
import './Payments.css'

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  const fetchPayments = async () => {
    try {
      const res = await API.get("payment/");
      setPayments(res.data);
    } catch (err) {
      setMessage("Failed to load payments");
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const handlePayment = async () => {
    if (!amount) {
      setMessage("Enter amount");
      return;
    }

    try {
      await API.post("payment/create/", {
        amount: amount,
      });

      setMessage("Payment created (pending)");
      setAmount("");
      fetchPayments();
    } catch (err) {
      setMessage("Payment failed");
    }
  };

  return (
    <div className="payment-container">
      <h2 className="payment-title">💳 Payments</h2>

      {message && <p className="payment-message">{message}</p>}

      <div className="payment-form">
        <input type="number" placeholder="Enter amount" 
          value={amount} onChange={(e) => setAmount(e.target.value)}/>

        <button className="payment-btn" onClick={handlePayment}>
          Pay
        </button>
      </div>

      <div className="payment-list">
        <h3>Your Payments</h3>

        {payments.length === 0 ? (
          <p>No payments yet</p>
        ) : (
          payments.map((p) => (
            <div className="payment-card" key={p.id}>
              <p>Amount: ₹{p.amount}</p>
              <p className={`status ${p.status}`}>Status: {p.status}</p>
              <p>Transaction ID: {p.transaction_id || "N/A"}</p>
              <p className="payment-date">Date: {p.created_at}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Payments;