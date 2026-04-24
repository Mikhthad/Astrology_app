import { useState, useEffect } from "react";
import API from "../../api/api";
import './Profile.css'
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    date_of_birth: "",
    time_of_birth: "",
    place_of_birth: "",
  });
  const navigate = useNavigate();

  const [message, setMessage] = useState("");

  const fetchProfile = async () => {
    try {
      const res = await API.get("profile/get/");
      setFormData(res.data);
    } catch (err) {
        console.log(err)
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("profile/", formData);
      setMessage("Profile saved successfully");
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      setMessage("Failed to save profile");
    }
  };

  return (
    <div className="profile-container">
      <h2 className="profile-title">Birth Details</h2>

      {message && <p className="profile-message">{message}</p>}

      <form className="profile-form" onSubmit={handleSubmit}>

        <input type="text" name="full_name" placeholder="Full Name" 
          value={formData.full_name} onChange={handleChange} required/>

        <input type="date" name="date_of_birth"
          value={formData.date_of_birth} onChange={handleChange} required/>

        <input type="time" name="time_of_birth" 
          value={formData.time_of_birth} onChange={handleChange} required/>

        <input type="text" name="place_of_birth" placeholder="Place of Birth" 
          value={formData.place_of_birth} onChange={handleChange} required/>

        <button type="submit" className="profile-btn">
          Save
        </button>

      </form>
    </div>
  );
};

export default Profile;