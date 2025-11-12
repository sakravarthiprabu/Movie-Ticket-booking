import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const MovieDetails = ({ movie, onProceed }) => {
  const navigate = useNavigate();
  
  // Redirect to movies page if no movie is selected
  useEffect(() => {
    if (!movie) {
      navigate("/movies");
    }
  }, [movie, navigate]);

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [userName, setUserName] = useState("");

  const handleProceed = async () => {
  if (userName && selectedDate && selectedTime) {
    try {
      // Save to MongoDB via backend
      const response = await fetch("http://localhost:5000/api/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userName,
          movieTitle: movie.title,
          date: selectedDate,
          time: selectedTime,
        }),
      });

      const data = await response.json();
      console.log(data.message); // Optional: Show success message

      onProceed(userName, selectedDate, selectedTime);
      navigate("/seats");
    } catch (error) {
      alert("Error saving booking: " + error.message);
    }
  } else {
    alert("Please fill all details before proceeding!");
  }
};


  return movie ? (
    <div className="movie-details">
      <h2 style={{color:"red", fontSize:"24px", fontWeight:"bold"}}>{movie.title}</h2>
      <img src={movie.poster} alt={movie.title} />
      <p>Rating⭐ {movie.rating}</p>

      <label>
        Enter Your Name:
        <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} />
      </label>

      <label>
        Select Date:
        <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
      </label>

      <label>
        Select Time:
        <select value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)}>
          <option value="">Select Time Slot</option>
          <option value="10:30 AM - 01:30 PM">10:30 AM - 01:30 PM</option>
          <option value="03:00 PM - 06:00 PM">03:00 PM - 06:00 PM</option>
          <option value="09.00 PM - 12:00 Am"> 09:00  PM - 12:00 AM</option>

        </select>
      </label>

      <button onClick={handleProceed} className="proceed-button">
        Proceed to Seat Selection
      </button>
    </div>
  ) : null;
};

export default MovieDetails;
