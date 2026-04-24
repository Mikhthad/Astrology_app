import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../../api/api";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await API.post("login/", formData);

      localStorage.setItem("access_token", res.data.tokens.access);
      localStorage.setItem("refresh_token", res.data.tokens.refresh);

      localStorage.setItem("user_type", res.data.user_type);

      if (res.data.user_type === "ADMIN") {
        navigate("/admin");
      } else if (res.data.user_type === "ASTROLOGER") {
        navigate("/astrologer"); 
      } else {
        navigate("/");
      }

    } catch (err) {
      console.log("FULL ERROR:", err);
      console.log("RESPONSE:", err.response);
      console.log("DATA:", err.response?.data);

      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Login failed");
      }
    }
  };

  return (
    <div>
      <h2>Login</h2>

      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input type="text" name="username" placeholder="Username" 
            value={formData.username} onChange={handleChange} required/>

        <input type="password" name="password" placeholder="Password" 
            value={formData.password} onChange={handleChange} required/>

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
};

export default Login;