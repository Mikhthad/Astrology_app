import { useEffect, useState } from "react";
import API from "../../api/api";
import './AstroProfile.css'
import { useNavigate } from "react-router-dom";

const AstroProfile = () => {
  const [formData, setFormData] = useState({
    experience_years: 0,
    specializtion: "",
    price_per_session: 0,
    is_available: true,
  });
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const fetchProfile = async () => {
    try {
      const res = await API.get("astrologer/profile/");
      setFormData(res.data);
    } catch (err) {
        console.log(err);
        setMessage("Failed to load profile");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put("astrologer/profile/update/", formData);
      setMessage("Profile updated successfully");
      navigate('/astrologer')
    } catch (err) {
      console.log(err)
      setMessage("Update failed");
    }
  };

  return (
    <div className="astro-profile-container">
      <h2 className="astro-profile-title">🔮 Astrologer Profile</h2>

      {message && <p className="astro-profile-message">{message}</p>}

      <form className="astro-profile-form" onSubmit={handleSubmit}>

        <input type="number" name="experience_years"placeholder="Experience (years)" 
            value={formData.experience_years || ""} onChange={handleChange}/>

        <input type="text" name="specialization" placeholder="Specialization" 
            value={formData.specializtion || ""} onChange={handleChange}/>

        <input type="number" name="price_per_session" placeholder="Price per session" 
            value={formData.price_per_session || ""} onChange={handleChange}/>

        <div className="astro-checkbox">
          <label>
            Available:
            <input type="checkbox" name="is_available" checked={formData.is_available || false} onChange={handleChange}/>
          </label>
        </div>

        <button className="astro-profile-btn" type="submit">Update Profile</button>

      </form>
    </div>
  );
};

export default AstroProfile;