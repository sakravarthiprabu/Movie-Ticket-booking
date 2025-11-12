import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import MovieList from "./MovieList";
import MovieDetails from "./MovieDetails";
import SeatSelection from "./SeatSelection";
import Confirmation from "./Confirmation";
import PaymentOptions from "./PaymentOptions";
import ContactDetails from "./ContactDetails";
import TheaterList from "./Admin/TheaterList";
import CashOnDeliveryPage from "./CashonDeliveryPage";
import GooglePay from "./Gpay";
import Register from "./Register";
import Login from "./Login";
import ShoppingCart from "./ShoppingCart";
import AdminLogin from "./Admin/adminLogin";
import AddMovie from "./Admin/AddMovie";
import LoginRedirect from "./Admin/LoginRedirect"; // ✅ Required for redirect protection
import TicketPage from "./Ticket";
// CSS Imports
import "./CashonDeliveryPage.css";
import "./MovieList.css";
import "./MovieDetails.css";
import "./Register.css";
import "./SeatSelection.css";
import "./Confirmation.css";
import "./TheaterList.css";
import "./PaymentOptions.css";
import "./ContactDetails.css";
import "./GooglePay.css";


const App = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [userName, setUserName] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);
  const [theaterName, setTheaterName] = useState("");
  const [theaterLocation, setTheaterLocation] = useState("");
  const [theaterAC, setTheaterAC] = useState(false);
  const [theaterShowTimes, setTheaterShowTimes] = useState([]);
  const [theaterId, setTheaterId] = useState(null);
  const [cartCourses, setCartCourses] = useState([]);
  const [movies, setMovies] = useState([]);
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);

  const totalAmountCalculationFunction = () => {
    return cartCourses.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/movies"
          element={<MovieList onSelectMovie={(movie) => setSelectedMovie(movie)} />}
        />
        <Route
          path="/theaters"
          element={
            <TheaterList
              movie={selectedMovie}
              onProceed={(name, date, time) => {
                setUserName(name);
                setSelectedDate(date);
                setSelectedTime(time);
              }}
            />
          }
        />
        <Route
          path="/seats"
          element={
            <SeatSelection
              onConfirm={(seats) => setSelectedSeats(seats)}
              bookedSeats={bookedSeats}
            />
          }
        />
        <Route
          path="/contact"
          element={<ContactDetails onProceed={(seats) => setSelectedSeats(seats)} />}
        />
        <Route
          path="/GPay"
          element={
            <GooglePay
              movie={selectedMovie}
              date={selectedDate}
              time={selectedTime}
              selectedSeats={selectedSeats}
              totalPrice={selectedSeats.length * (selectedMovie?.price || 0)}
              userDetails={{ name: userName, contact: "9999999999" }}
              theaterName={theaterName}
              theaterLocation={theaterLocation}
              theaterAC={theaterAC}
            />
          }
        />
        <Route path="/cash" element={<CashOnDeliveryPage />} />
        <Route
          path="/canteen"
          element={
            <ShoppingCart
              filterCourseFunction={[]} // optional
              addCourseToCartFunction={(item) => console.log("Add", item)}
              movie={selectedMovie}
              date={selectedDate}
              time={selectedTime}
              selectedSeats={selectedSeats}
              totalPrice={selectedSeats.length * (selectedMovie?.price || 0)}
              userDetails={{ name: userName, contact: "9999999999" }}
              theaterName={theaterName}
              theaterLocation={theaterLocation}
              theaterAC={theaterAC}
            />
          }
        />
        <Route
          path="/confirmation"
          element={
            <Confirmation
              movie={selectedMovie}
              date={selectedDate}
              time={selectedTime}
              selectedSeats={selectedSeats}
              totalPrice={selectedSeats.length * (selectedMovie?.price || 0)}
              userDetails={{ name: userName }}
              theaterName={theaterName}
              theaterLocation={theaterLocation}
              theaterAC={theaterAC}
            />
          }
        />
        <Route path="/ticket" element= {<TicketPage /> } />
        <Route
          path="/admin-login"
          element={<AdminLogin setAdminAuthenticated={setAdminAuthenticated} />}
        />
        <Route
          path="/addmovie"
          element={
            adminAuthenticated ? (
              <AddMovie movies={movies} setMovies={setMovies} />
            ) : (
              <LoginRedirect />
            )
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
