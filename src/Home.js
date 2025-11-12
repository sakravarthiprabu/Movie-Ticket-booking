import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Welcome to Movie Booking 🎬</h1>
        <p>Book your favorite movies in seconds with an amazing experience!</p>
        <div className="button-group">
          <button onClick={() => navigate("/addmovie")} className="login-button">
            Admin Login 🔒
          </button>
          <button onClick={() => navigate("/register")} className="login-button">
            User Login 🎟️
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
