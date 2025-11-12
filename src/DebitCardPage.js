import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./DebitCardPage.css"; // Import the updated CSS

const DebitCardPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedSeats, formData } = location.state || {};
  const [cardNumber, setCardNumber] = useState("");

  // Function to load Razorpay script dynamically
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (document.getElementById("razorpay-sdk")) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.id = "razorpay-sdk";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // Function to handle payment
  const handlePayment = async () => {
    if (!cardNumber) {
      alert("⚠️ Please enter your card number.");
      return;
    }

    const isRazorpayLoaded = await loadRazorpay();
    if (!isRazorpayLoaded) {
      alert("❌ Failed to load Razorpay. Please try again.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: 50000 }), // ₹500 in paise
      });

      const data = await response.json();
      if (!data.orderId) throw new Error("❌ Order ID not received from backend.");

      const paymentOptions = {
        key: "rzp_test_BokmzbCh59qmQB",
        amount: 50000,
        currency: "INR",
        name: "Your Company Name",
        description: "Movie Ticket Booking",
        order_id: data.orderId,
        handler: function (response) {
          alert(`✅ Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
          navigate("/confirmation", {
            state: { selectedSeats, formData, paymentMethod: "Debit/Credit Card" },
          });
        },
        prefill: {
          email: "customer@example.com",
          contact: "9999999999",
        },
        theme: { color: "#ff9800" },
      };

      const razorpay = new window.Razorpay(paymentOptions);
      razorpay.open();
    } catch (error) {
      console.error("Payment error:", error);
      alert("❌ Error processing payment. Please try again.");
    }
  };

  return (
    <div className="payment-container">
      <div className="payment-card">
        <h2 className="payment-title">Enter Debit/Credit Card Details</h2>
        <input
          type="text"
          className="card-input"
          placeholder="Enter Card Number"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
        />
        <button className="payment-button" onClick={handlePayment}>
          Confirm Payment
        </button>
      </div>
    </div>
  );
};

export default DebitCardPage;
