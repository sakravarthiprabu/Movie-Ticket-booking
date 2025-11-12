import React from "react";
import "./PaymentOptions.css"; // Import your CSS file for styling


const PaymentPage = ({
  movie,
  date,
  time,
  selectedSeats,
  totalPrice,
  userDetails,
  theaterName,
  theaterLocation,
  theaterAC,
}) => {
  return (
    <div className="payment-container">
      <h1>Payment Summary</h1>

      <div className="summary-section">
        <h2>Movie Details</h2>
        <p><strong>Movie:</strong> {movie?.title}</p>
        <p><strong>Date:</strong> {date}</p>
        <p><strong>Time:</strong> {time}</p>
        <p><strong>Seats:</strong> {selectedSeats.join(", ")}</p>
        <p><strong>Total Price:</strong> ₹{totalPrice}</p>
      </div>

      <div className="summary-section">
        <h2>Theater Details</h2>
        <p><strong>Name:</strong> {theaterName}</p>
        <p><strong>Location:</strong> {theaterLocation}</p>
        <p><strong>AC Available:</strong> {theaterAC ? "Yes" : "No"}</p>
      </div>

      <div className="summary-section">
        <h2>User Details</h2>
        <p><strong>Name:</strong> {userDetails.name}</p>
        <p><strong>Contact:</strong> {userDetails.contact}</p>
      </div>

      {/* Add your payment method options here */}
      <button className="pay-now-button">Proceed to Pay</button>
    </div>
  );
};

export default PaymentPage;
