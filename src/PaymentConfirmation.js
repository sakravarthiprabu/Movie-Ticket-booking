import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./PaymentConfirmation.css"; // Import CSS

const PaymentConfirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedSeats, formData, paymentMethod } = location.state || {};

  return (
    <div className="confirmation-container">
      <div className="confirmation-card">
        <h2 className="confirmation-title">Payment Confirmation</h2>

        <p className="confirmation-text">
          <strong>Selected Payment Method:</strong> {paymentMethod}
        </p>

        <p className="confirmation-text">
          <strong>Seats:</strong> {selectedSeats?.length ? selectedSeats.join(", ") : "No seats selected"}
        </p>

        <p className="confirmation-text">
          <strong>Name:</strong> {formData?.name || "N/A"}
        </p>

        <button className="confirm-button" onClick={() => navigate("/")}>
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default PaymentConfirmation;
