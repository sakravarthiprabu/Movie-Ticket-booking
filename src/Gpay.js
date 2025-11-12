import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const GooglePay = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const amount = location.state?.amount || 0;
  const userDetails = location.state?.userDetails;
  const cart = location.state?.cart; // ✅ fixed

  const handlePayment = () => {
    const options = {
      key: "rzp_test_9A30vkROvi0oex",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZXk1dz8Nlsth93fixCOLVKPsJflxlBRrPig&s",
      amount: (totTicket+canteen) * 100, // Razorpay expects paise
      currency: "INR",
      name: "Dolphin Infotech",
      description: "Product Purchase",
      method: {
        upi: true,
      },
      handler: function (response) {
        navigate("/confirmation", {
          state: {
            paymentId: response.razorpay_payment_id,
            amount,
            userDetails,
            cart, // ✅ pass cart to confirmation page
          },
        });
      },
      prefill: {
        name: userDetails?.name,
        contact: userDetails?.contact,
        email: "",
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();

  };

  const book = JSON.parse(localStorage.getItem('booking')) || {}; // Parse as JSON for better handling
  const canteen=book.canteen_amount||0;

  function calculatePrice() {
    const pricePerTicket = book.price || 0; // Fallback to 0 if not available
    return book.seats.length * pricePerTicket;
  }
  const totTicket = calculatePrice(); // Calculate total price based on selected seats
  return (

    <div className="gpay-container">

      <div className="gpay-card">
        <img src="data:image/png;base64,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" />
        <h2 className="gpay-title">Google Pay Payment</h2>
        <p className="gpay-amount">Ticket Amount: <span>₹{totTicket}</span></p>
        <p className="gpay-amount">Canteen Amount: <span>₹{canteen}</span></p>
        <p className="gpay-amount">Total Amount: <span>₹{totTicket+canteen}</span></p>
        <button className="gpay-button" onClick={handlePayment}>
          Pay with Google Pay
        </button>
      </div>
    </div>

  );
};

export default GooglePay;
