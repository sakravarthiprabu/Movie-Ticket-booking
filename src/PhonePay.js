import React from "react";

const PhonePay = ({ amount }) => {
  const handlePayment = () => {
    const options = {
      key: "rzp_test_BokmzbCh59qmQB",
      amount: amount * 100,
      currency: "INR",
      name: "DOlohin ",
      description: "PhonePe Payment",
      method: {
        upi: true,
      },
      handler: (response) => {
        alert(`✅ Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
      },
      theme: { color: "#3399cc" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return <button onClick={handlePayment}>Pay with PhonePe</button>;
};

export default PhonePay;
