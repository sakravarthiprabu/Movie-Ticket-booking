import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const CashOnDeliveryPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  // ✅ FIRST: Destructure from location.state
  const {
    userName = "N/A",
    contact = "N/A",
    email = "N/A",
    seats = [],
    movie = {},
    moviePoster = "",
    theaterName = "N/A",
    theaterLocation = "N/A",
    theaterAC = false,
    date = "N/A",
    time = "N/A",
  } = location.state || {};

  // ✅ THEN: Calculate totalPrice AFTER movie and seats are defined
  const totalPrice = (movie?.price || 0) * seats.length;

  const handlePayment = () => {
    setStep(2);
    setTimeout(() => setStep(3), 2000);
  };

  const handleNavigateToTicket = () => {
    navigate("/ticket", {
      state: {
        userName,
        contact,
        email,
        seats,
        movie,
        moviePoster,
        date,
        time,
        totalPrice,
        theaterName,
        theaterLocation,
        theaterAC,
      },
    });
  };

  return (
    <div className="cash-page-container">
      <h2>💵 Cash On Delivery</h2>

      {step === 1 && (
        <div className="initial-section">
          <img
            src="https://s3-eu-central-1.amazonaws.com/euc-cdn.freshdesk.com/data/helpdesk/attachments/production/77058006736/original/cBj33EQehtyYb_pJcZL27dYGjmgIXHPRHw.jpg?1638374144"
            alt="Cash Payment"
            className="cash-image"
          />
          <button className="payment-button" onClick={handlePayment}>
            Proceed to Pay
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="success-box">
          <img
            src="https://t3.ftcdn.net/jpg/13/13/39/54/360_F_1313395442_qimVJVf35ThMWNoWedJWL6OfSTvNIFLI.jpg"
            alt="Success"
            className="success-image"
          />
          <p className="success-text">Payment Successful!</p>
        </div>
      )}

      {step === 3 && (
        <div className="details-container">
          <h3>🎟️ Booking Confirmed</h3>

          <div className="movie-details-row">
            {moviePoster && (
              <img
                src={moviePoster}
                alt={movie?.title || "Movie"}
                className="poster-image"
              />
            )}

            <div className="movie-info">
              <h4>🎬 Movie Details</h4>
              <p><strong>Movie:</strong> {movie?.title}</p>
              <p><strong>Date:</strong> {date}</p>
              <p><strong>Time:</strong> {time}</p>
              <p><strong>Seats:</strong> {seats.join(", ")}</p>
              <p><strong>Total Price:</strong> ₹{totalPrice}</p>
            </div>
          </div>

          <h4>User Details</h4>
          <p><strong>Name:</strong> {userName}</p>
          <p><strong>Email:</strong> {email}</p>
          <p><strong>Phone:</strong> {contact}</p>

          <h4>🏢 Theater Details</h4>
          <p><strong>Name:</strong> {theaterName}</p>
          <p><strong>Location:</strong> {theaterLocation}</p>
          <p><strong>Type:</strong> {theaterAC ? "AC" : "Non-AC"}</p>

          <button className="navigate-btn" onClick={handleNavigateToTicket}>
            ✅ Go to Confirmation Page
          </button>
        </div>
      )}
    </div>
  );
};

export default CashOnDeliveryPage;
