  import React, { useState } from "react";
  import { useLocation, useNavigate } from "react-router-dom";
  import DatePicker from "react-datepicker";
  import "react-datepicker/dist/react-datepicker.css";
  import { addDays } from "date-fns";

  const theaterData = {
    "Avatar 2": [
        { id: 1, name: "PVR Cinemas", location: "Chennai", ac: true, showTimes: ["10:00 AM", "1:00 PM", "4:00 PM"] },
        { id: 2, name: "INOX IMAX", location: "Chennai", ac: true, showTimes: ["11:30 AM", "2:30 PM", "6:30 PM"] },
      ],
      Inception: [
        { id: 3, name: "Cinepolis", location: "Madurai", ac: false, showTimes: ["9:30 AM", "12:30 PM", "3:30 PM"] },
        { id: 4, name: "PVR IMAX", location: "Madurai", ac: true, showTimes: ["10:00 AM", "2:00 PM", "5:00 PM"] },
      ],
      Interstellar: [
        { id: 5, name: "Carnival Cinemas", location: "Madurai", ac: true, showTimes: ["10:00 AM", "1:30 PM", "7:00 PM"] },
        { id: 6, name: "INOX 4DX", location: "Madurai", ac: false, showTimes: ["11:00 AM", "3:00 PM", "8:00 PM"] }, 
      ],
      "X-Man": [
        { id: 7, name: "PVR Mega Mall", location: "Chennai", ac: true, showTimes: ["9:00 AM", "1:00 PM", "5:00 PM"] },
        { id: 8, name: "INOX Cinemas", location: "Chennai", ac: false, showTimes: ["10:30 AM", "2:30 PM", "6:30 PM"] },
      ],
      MaleFicent: [
        { id: 9, name: "Carnival IMAX", location: "Chennai", ac: true, showTimes: ["11:00 AM", "3:00 PM", "7:00 PM"] },
        { id: 10, name: "PVR Gold Class", location: "Chennai", ac: false, showTimes: ["12:00 PM", "4:00 PM", "8:00 PM"] },
      ],
      UnderWorld: [
        { id: 11, name: "Cinepolis Premium", location: "Chennai", ac: true, showTimes: ["9:00 AM", "1:30 PM", "6:00 PM"] },
        { id: 12, name: "INOX ScreenX", location: "Chennai", ac: false, showTimes: ["10:00 AM", "2:00 PM", "7:00 PM"] },
      ],
      Marco: [
        { id: 13, name: "PVR Luxe", location: "Madurai", ac: true, showTimes: ["9:30 AM", "12:30 PM", "3:30 PM"] },
        { id: 14, name: "INOX 3D", location: "Madurai", ac: false, showTimes: ["10:30 AM", "1:30 PM", "6:30 PM"] },
      ],
      "Beauty And The Beast": [
        { id: 15, name: "Cinepolis VIP", location: "Madurai", ac: true, showTimes: ["9:00 AM", "2:00 PM", "7:00 PM"] },
        { id: 16, name: "PVR Platinum", location: "Madurai", ac: false, showTimes: ["11:30 AM", "4:00 PM", "9:00 PM"] },
      ],
      "Pirate Of The Caribbean": [
        { id: 17, name: "PVR IMAX", location: "Chennai", ac: true, showTimes: ["9:00 AM", "2:00 PM", "7:00 PM"] },
        { id: 18, name: "PVR Platinum", location: "Chennai", ac: false, showTimes: ["11:30 AM", "4:00 PM", "9:00 PM"] },
      ],
      "The Escasty Of The Gold": [
        { id: 19, name: "Cinepolis VIP", location: "Chennai", ac: true, showTimes: ["9:00 AM", "2:00 PM", "7:00 PM"] },
        { id: 20, name: "PVR Platinum", location: "Chennai", ac: false, showTimes: ["11:30 AM", "4:00 PM", "9:00 PM"] },
      ],
  };
  const TheaterList = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const movie = location.state?.movie;
    


    const [selectedShowtime, setSelectedShowtime] = useState({});
    const [selectedDate, setSelectedDate] = useState({});
    const [selectedTheater, setSelectedTheater] = useState({});
    console.log(selectedShowtime);
    console.log(selectedDate);


    const moviePrices = {
      "Avatar 2": 120,
      "Inception": 150,
      "Interstellar": 200,
      "Beauty And The Beast": 150,
      "X-Man": 120,
      "Maleficent": 180,
      "Underworld": 160,
      "Marco": 210,
      "The Escasty Of The Gold": 320,
      "Pirate Of The Caribbean": 120,
    };
    
    const movieWithPrice = {
      ...movie,
      price: moviePrices[movie.title] || 100, // fallback price
    };
    

    if (!movie || !theaterData[movie.title]) {
      return <p>Movie or theater details not available. Please go back and select again.</p>;
    }
    

    const handleShowtimeClick = (theaterId, time) => {
      setSelectedShowtime((prev) => ({ ...prev, [theaterId]: time }));
    };

    const handleDateChange = (theaterId, date) => {
      setSelectedDate((prev) => ({ ...prev, [theaterId]: date }));
    };

    const handleTheaterSelect = (theater) => {
      setSelectedTheater(theater);
    };

    const handleBooking = (theater) => {
      if (!selectedShowtime[theater.id] || !selectedDate[theater.id]) {
        alert("❗ Please select a date and showtime before booking.");
        return;
      }

      localStorage.setItem('booking',JSON.stringify({
        movie:movie.title,
        price:movie.price,
        date:selectedDate,
        time:selectedShowtime

      }))
      
      navigate("/seats", {
        state: {
          movie: movieWithPrice,
          theater,
          time: selectedShowtime[theater.id],
          date: selectedDate[theater.id].toISOString().split("T")[0],
        },
      });
      
    };
    return (
      <div className="theater-list">
        <h2 className="heading">🎥 Theaters Showing {movie.title}</h2>
    
        {/* Apply correct layout wrapper */}
        <div className="movie-theater-row">
    
          {/* Movie Info Block */}
          <div className="movie-details">
            <img src={movie.poster} alt={movie.title} />
            <div className="details">
              <h3>{movie.title}</h3>
              <p>⭐ Rating: {movie.rating}</p>
              <p>💰 Price: {movie.price}</p>
            </div>
          </div>
    
          {/* Theater List Block */}
          <div className="theater-container">
            {theaterData[movie.title].map((theater) => (
              <div key={theater.id} className="theater-card">
                <h3 className="theater-name">{theater.name}</h3>
                <p>📍 Location: {theater.location}</p>
                <p className="theater-ac">❄ {theater.ac ? "AC Theater" : "Non-AC Theater"}</p>
    
                <p>📅 Select Date:</p>
                <div className="custom-date-picker">
                  <DatePicker
                    selected={selectedDate[theater.id]}
                    onChange={(date) => handleDateChange(theater.id, date)}
                    minDate={new Date()}
                    maxDate={addDays(new Date(), 30)}
                    dateFormat="dd MMMM yyyy"
                    className="custom-date-input"
                    placeholderText="Select a date"
                  />
                </div>
    
                <p>⏰ Available Showtimes:</p>
                <div className="showtimes">
                  {theater.showTimes.map((time) => (
                    <button
                      key={time}
                      className={`time-btn ${selectedShowtime[theater.id] === time ? "selected" : ""}`}
                      onClick={() => handleShowtimeClick(theater.id, time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>
    
                {selectedShowtime[theater.id] && selectedDate[theater.id] && (
                  <button className="book-ticket-btn" onClick={() => handleBooking(theater)}>
                    🎟️ Book Ticket
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
    
  };

  export default TheaterList;
