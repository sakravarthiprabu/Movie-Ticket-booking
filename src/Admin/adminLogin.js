import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './AdminLogin.css';

const AdminLogin = ({ setAdminAuthenticated }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === "admin" && password === "admin123") {
      setAdminAuthenticated(true);
      navigate("/addmovie");
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="login-container">
      <h2>Admin Login</h2>
      <label htmlFor="admin-username">Username</label>
      <input
        id="admin-username"
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      /><br />

      <label htmlFor="admin-password">Password</label>
      <input
        id="admin-password"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleLogin()}
      /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default AdminLogin;
