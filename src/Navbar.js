import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1 className="logo">🎬 Movie Booking</h1>
      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">Movies</a></li>
        <li><a href="#">Bookings</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
