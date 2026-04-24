import { useEffect, useState } from "react";
import API from "../../api/api";
import './Astrologers.css'

const Astrologers = () => {
  const [astrologers, setAstrologers] = useState([]);
  const [error, setError] = useState("");

  const fetchAstrologers = async () => {
    try {
      const res = await API.get("admin/astrologers/");
      setAstrologers(res.data);
    } catch (err) {
      setError("Failed to load astrologers");
    }
  };

  useEffect(() => {
    fetchAstrologers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this astrologer?")) return;

    try {
      await API.delete(`admin/astrologers/delete/${id}/`);
      fetchAstrologers(); 
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="astro-admin-container">
      <h2 className="astro-admin-title">🔮 Astrologers</h2>

      {error && <p className="astro-admin-error">{error}</p>}

      <table className="astro-admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Experience</th>
            <th>Specialization</th>
            <th>Price</th>
            <th>Available</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {astrologers.map((astro) => (
            <tr key={astro.id}>
              <td>{astro.id}</td>
              <td>{astro.user?.username}</td>
              <td>{astro.experience_years}</td>
              <td>{astro.specializtion}</td>
              <td>{astro.price_per_session}</td>
              <td className={ astro.is_available ? "available" : "not-available"}>
                {astro.is_available ? "Yes" : "No"}
              </td>
              <td>
                <button className="btn-delete" onClick={() => handleDelete(astro.id)}>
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

export default Astrologers;