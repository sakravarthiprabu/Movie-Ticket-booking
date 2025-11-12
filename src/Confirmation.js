import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import "./Confirmation.css";

const Confirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    moviePoster,
    movieTitle,
    theaterName,
    theaterLocation,
    theaterAC,
    date,
    time,
    selectedSeats = [],
    price = 0,
    formData = {},
    paymentId,
  } = location.state || {};

  

  const totalPrice = selectedSeats.length * price;

  const book = JSON.parse(localStorage.getItem("booking")) || {};

  const bookingDate = book.date ? new Date(Object.values(book.date)[0]) : new Date();
  const bookingTime = book.time ? Object.values(book.time)[0] : "N/A";
  const cant = book.canteen_amount || 0;

  const formattedDate = bookingDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const calculatePrice = () => {
    const pricePerTicket = book.price || 0;
    return book.seats.length * pricePerTicket;
  };

  const totCost = calculatePrice();

  

  // ✅ Move useEffect INSIDE the component body
  useEffect(() => {
    const saveToMongoDB = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/confirm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userName: book.userName || "Guest",
            email: book.email || "N/A",
            phone: book.phone || "N/A",
            movieTitle: book.movie || movieTitle,
            moviePoster : book.moviePoster || moviePoster,

            theaterName: book.theaterName,
            theaterLocation: book.theaterLocation,
            theaterAC,
            date: formattedDate,
            time: bookingTime,
            seats: book.seats,
            paymentId,
            ticketPrice: totCost,
            canteenPrice: cant,
            totalAmount: cant + totCost,
          }),
        });

        const result = await response.json();
        console.log("MongoDB save:", result.message);
      } catch (error) {
        console.error("Error saving to MongoDB:", error);
      }
    };

    saveToMongoDB();
  }, []);

  return (
    <div className="confirmation-container">
      <h2 className="confirmed-title">🎉 Booking Confirmed!</h2>

      <div className="poster-section">
        <img src={moviePoster} alt={movieTitle} className="movie-confirm-poster" />
        <h3>{movieTitle}</h3>
      </div>

      <div className="confirmation-details">
        {/* User Details Card */}
        <div className="confirmation-card">
          <p className="card-title">USER DETAILS:</p>
          <p>👤 <strong>Name:</strong> {book.userName || "Guest"}</p>
          <p>📧 <strong>Email:</strong> {book.email || "N/A"}</p>
          <p>📱 <strong>Phone:</strong> {book.phone || "N/A"}</p>
          <p>📱 <strong>Poster:</strong> {book.moviePoster || "N/A"}</p>
        </div>

        {/* Theater Details Card */}
        <div className="confirmation-card">
          <p className="card-title">THEATER DETAILS:</p>
          <p>🏢 <strong>Theater:</strong> {book.theaterName}</p>
          <p>📌 <strong>Location:</strong> {book.theaterLocation}</p>
          <p>❄️ <strong>AC Available:</strong> {theaterAC ? "Yes" : "No"}</p>
        </div>

        {/* Movie Details Card */}
        <div className="confirmation-card">
          <p className="card-title">MOVIE DETAILS:</p>
          <p>🎬 <strong>Movie Name:</strong> {book.movie || "N/A"}</p>
          <p>📅 <strong>Date:</strong> {formattedDate}</p>
          <p>⏰ <strong>Time:</strong> {bookingTime}</p>
          <p>🪑 <strong>Seats:</strong> {book.seats?.join(", ")}</p>
          <p>💵 <strong>Price per ticket:</strong> ₹{book.price}</p>
        </div>

        {/* Transaction Details Card */}
        <div className="confirmation-card">
          <p className="card-title">TRANSACTION DETAILS:</p>
          <p>🔐 <strong>Payment ID:</strong> {paymentId}</p>
          <p>💰 <strong>Total Ticket Price:</strong> ₹{totCost}</p>
          <p>🍿 <strong>Canteen Price:</strong> ₹{cant}</p>
          <p>🧾 <strong>Total Price:</strong> ₹{cant + totCost}</p>
        </div>
      </div>
      

      <div className="button-group">
        <button className="back-button" onClick={() => navigate("/seats")}>
          <FaArrowLeft /> Previous
        </button>

        <button
          className="ticket-button"
          onClick={() =>
            navigate("/ticket", {
              state: {
                userName: formData.name,
                email: formData.email,
                phone: formData.phone,
                movieTitle,
                moviePoster,
                theaterName,
                theaterLocation,
                theaterAC,
                date,
                time,
                seats: selectedSeats,
                totalPrice,
              },
            })
          }
        >
          🎫 View Ticket
        </button>
      </div>
    </div>
  );
};



export default Confirmation;
