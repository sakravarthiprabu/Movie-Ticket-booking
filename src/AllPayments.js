NPMimport React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// Import images (store in an `assets` folder)
import gpayLogo from "./assets/gpay-logo.png";
import phonepeLogo from "./assets/phnpay-logo.png";
import paytmLogo from "./assets/paytm-logo.png";
const paymentOptions = [
  { name: "Google Pay", logo: gpayLogo, route: "/googlepay" },
  { name: "PhonePe", logo: phonepeLogo, route: "/phonepe" },
  { name: "Paytm", logo: paytmLogo, route: "/paytm" },
];

const AllPayments = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedSeats, formData } = location.state || {};

  const [selectedApp, setSelectedApp] = useState("");

  const handlePayment = () => {
    if (!selectedApp) {
      alert("Please select a payment app.");
      return;
    }

    const paymentRoute = paymentOptions.find(option => option.name === selectedApp)?.route;
    
    if (paymentRoute) {
      navigate(paymentRoute, { state: { selectedSeats, formData, paymentMethod: selectedApp } });
    } else {
      alert("Invalid payment method selected.");
    }
  };

  return (
    <div className="gpay-container">
      <div className="gpay-card">
        <h2 className="gpay-title">Select Payment App</h2>
        <div className="payment-options">
          {paymentOptions.map((option) => (
            <button
              key={option.name}
              className={`payment-button ${selectedApp === option.name ? "selected" : ""}`}
              onClick={() => setSelectedApp(option.name)}
            >
              <img src={option.logo} alt={option.name} className="app-logo" />
              {option.name}
            </button>
          ))}
        </div>
        <button className="pay-now-button" onClick={handlePayment}>
          Proceed to Pay
        </button>
      </div>
    </div>
  );
};

export default AllPayments;
