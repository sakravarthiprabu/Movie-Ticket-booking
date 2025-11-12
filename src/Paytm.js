import React from "react";

const Paytm = ({ amount }) => {
  const handlePayment = () => {
    const options = {
      key: "PXmE3fsFnVwRns",
      amount: amount * 100,
      currency: "INR",
      name: "Dolphin",
      description: "Paytm Payment",
      method: {
        wallet: "paytm",
      },
      handler: (response) => {
        alert(`✅ Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
      },
      theme: { color: "#3399cc" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return <button onClick={handlePayment}>Pay with Paytm</button>;
};

export default Paytm;
