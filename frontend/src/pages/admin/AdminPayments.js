import { useEffect, useState } from "react";
import API from "../../api/api";
import './AdminPayments.css'

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [error, setError] = useState("");

  const fetchPayments = async () => {
    try {
      const res = await API.get("admin/payments/");
      setPayments(res.data);
    } catch (err) {
      setError("Failed to load payments");
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await API.put(`admin/payments/update/${id}/`, {
        status: newStatus,
      });

      fetchPayments(); 
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div className="admin-pay-container">
      <h2 className="admin-pay-title">💳 Payments</h2>

      {error && <p className="admin-pay-error">{error}</p>}

      <table className="admin-pay-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Booking</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Transaction ID</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {payments.map((payment) => (
            <tr key={payment.id}>
              <td>{payment.id}</td>
              <td>{payment.user?.username}</td>
              <td>{payment.booking?.id || "N/A"}</td>
              <td>{payment.amount}</td>
              <td className={`status status-${payment.status}`}>
                <select value={payment.status}
                  onChange={(e) => handleStatusChange(payment.id, e.target.value)}>
                  <option value="PENDING">PENDING</option>
                  <option value="SUCCESS">SUCCESS</option>
                  <option value="FAILED">FAILED</option>
                </select>
              </td>
              <td>{payment.transaction_id || "-"}</td>
              <td>Update</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Payments;