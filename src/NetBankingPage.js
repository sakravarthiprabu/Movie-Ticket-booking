import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const NetBankingPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedSeats, formData } = location.state || {};

  const [bank, setBank] = useState("");

  const handlePayment = () => {
    if (!bank) {
      alert("Please select a bank.");
      return;
    }
    alert(`Payment Successful via ${bank}`);
    navigate("/confirmation", { state: { selectedSeats, formData, paymentMethod: bank } });
  };

  return (
    <div>
      <h2>Select Bank for Net Banking</h2>
      <select value={bank} onChange={(e) => setBank(e.target.value)}>
        <option value="">Select Bank</option>
        <option value="SBI">SBI</option>
        <option value="HDFC">HDFC</option>
        <option value="ICICI">ICICI</option>
      </select>
      <button onClick={handlePayment}>Confirm Payment</button>
    </div>
  );
};

export default NetBankingPage;
