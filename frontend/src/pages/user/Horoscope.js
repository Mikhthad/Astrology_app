import { useState, useEffect } from "react";
import API from "../../api/api";
import './Horoscope.css'

const Horoscope = () => {
  const [horoscopes, setHoroscopes] = useState([]);
  const [reportType, setReportType] = useState("DAILY");
  const [message, setMessage] = useState("");

  const fetchHoroscopes = async () => {
    try {
      const res = await API.get("horoscope/");
      setHoroscopes(res.data);
    } catch (err) {
      setMessage("Failed to load horoscope");
    }
  };

  useEffect(() => {
    fetchHoroscopes();
  }, []);

  const handleGenerate = async () => {
    setMessage("");

    try {
      await API.post("horoscope/generate/", {
        report_type: reportType,
      });
      setMessage("Horoscope generated successfully");
      fetchHoroscopes();
    } catch (err) {
      console.log("ERROR:", err.response?.data);
      setMessage("Failed to generate horoscope");
    }
  };

  return (
    <div className="horo-container">
      <h2 className="horo-title">🔮 Horoscope</h2>

      {message && <p className="horo-message">{message}</p>}

      <div className="horo-generate">
        <h3>Generate Horoscope</h3>

        <select className="horo-select" value={reportType} onChange={(e) => setReportType(e.target.value)}>
          <option value="DAILY">Daily</option>
          <option value="WEEKLY">Weekly</option>
          <option value="MONTHLY">Monthly</option>
          <option value="FULL">Full Report</option>
        </select>

        <button className="horo-btn" onClick={handleGenerate}>
          Generate
        </button>
      </div>

      <div className="horo-list">
        <h3>Your Horoscope Reports</h3>

        {horoscopes.length === 0 ? (
          <p>No reports yet</p>
        ) : (
          horoscopes.map((horo) => (
            <div className="horo-card" key={horo.id}>
              <h4 className="horo-type">{horo.report_type}</h4>
              <p>{horo.content}</p>
              <small className="horo-date">{horo.created_at}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Horoscope;