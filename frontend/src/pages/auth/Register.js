import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../../api/api";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    user_type: "USER",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await API.post("register/", formData);
      localStorage.setItem("access_token", res.data.tokens.access);
      localStorage.setItem("refresh_token", res.data.tokens.refresh);

      navigate("/login");
    } catch (err) {
      console.log("FULL ERROR:", err);
      console.log("RESPONSE:", err.response);
      console.log("DATA:", err.response?.data);

      if (err.response?.data) {
        setError(JSON.stringify(err.response.data));
      } else {
        setError("Registration failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Register</h2>

        {error && <p>{error}</p>}

        <input type="text" name="username" placeholder="Username" 
            value={formData.username} onChange={handleChange} required/>

        <input type="email" name="email" placeholder="Email"
            value={formData.email} onChange={handleChange} required/>

        <input type="text" name="phone" placeholder="Phone" 
            value={formData.phone} onChange={handleChange} />

        <select name="user_type" value={formData.user_type} onChange={handleChange}>
          <option value="USER">User</option>
          <option value="ASTROLOGER">Astrologer</option>
        </select>

        <input type="password" name="password" placeholder="Password"
            value={formData.password} onChange={handleChange} required/>

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;