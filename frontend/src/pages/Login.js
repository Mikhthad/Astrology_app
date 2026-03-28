import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

function Login() {
  const [data, setData] = useState({ username: "", password: "" });

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/login/",
        data
      );

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("user_id", res.data.user_id);

      if (res.data.role === "admin") {
        window.location.href = "/users";
      } else if (res.data.role === "developer") {
        window.location.href = "/developer";
      }

    } catch (error) {
      console.log(error.response?.data);
      alert("Login Failed");
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <input
        placeholder="username"
        onChange={(e) =>
          setData({ ...data, username: e.target.value })
        }
      />

      <input
        placeholder="password"
        type="password"
        onChange={(e) =>
          setData({ ...data, password: e.target.value })
        }
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;