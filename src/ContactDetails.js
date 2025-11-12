import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ContactDetails.css";

const ContactDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedSeats, theaterName, date, time, movie, theaterLocation, theaterAC } = location.state || {};

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    agree: false,
  });

  const [showTerms, setShowTerms] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agree) {
      alert("You must agree to the Terms & Conditions.");
      return;
    }

    const existingData = JSON.parse(localStorage.getItem('booking'))
    const updatedData={
      ...existingData,
      userName: formData.name,
      email: formData.email,
      phone: formData.phone
    }
    console.log(updatedData)
    localStorage.setItem('booking',JSON.stringify(updatedData))
       

    navigate("/canteen", {
      state: {
        ...location.state,
        contactDetails: formData,
      },
    });
    
  };

  return (
    <div className="contact-container">
      <div className="contact-card">
        <h2>Enter Your Contact Details</h2>
        <form onSubmit={handleSubmit} className="contact-form">
          <label>Name:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />

          <label>Email:</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />

          <label>Phone:</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />

          <div className="terms">
            <input type="checkbox" name="agree" checked={formData.agree} onChange={handleChange} />
            <span>
              I agree to the{" "}
              <a href="#!" onClick={() => setShowTerms(!showTerms)}>Terms & Conditions</a>
            </span>
          </div>

          {showTerms && (
            <div className="terms-box">
              <h4>Movie Watching Rules:</h4>
              <ul>
                <li>No mobile phone usage during the movie.</li>
                <li>Please keep quiet and do not disturb others.</li>
                <li>Outside food and drinks are not allowed.</li>
                <li>Arrive 10 minutes early for seating.</li>
                <li>Maintain cleanliness and hygiene.</li>
              </ul>
            </div>
          )}

          <button type="submit" className="submit-button">Next: Payment</button>
        </form>
      </div>
    </div>
  );
};

export default ContactDetails;
