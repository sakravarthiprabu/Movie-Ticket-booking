import React, { useState } from "react";
import "./SeatSelection.css";
import { useLocation, useNavigate } from "react-router-dom";

const allRowLabels = Array.from({ length: 26 }, (_, i) =>
  String.fromCharCode(65 + i)
);
const coupleSeatRows = allRowLabels.slice(-5); // V, W, X, Y, Z
const columnsPerRow = 10;

const generateSeatMap = () => {
  const seats = [];
  allRowLabels.forEach((row) => {
    for (let col = 1; col <= columnsPerRow; col++) {
      const seatId = `${row}${col}`;
      const isCouple = coupleSeatRows.includes(row);
      seats.push({ id: seatId, row, col, isCouple });
    }
  });
  return seats;
};

const SeatSelection = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState([]);

  console.log(selectedSeats)

  const bookedSeatIds = new Set(["A1", "B3", "Y7", "Z2"]);
  const allSeats = generateSeatMap();

  const toggleSeat = (seatId) => {
    if (bookedSeatIds.has(seatId)) return;

    const isCouple = coupleSeatRows.includes(seatId[0]);
    if (isCouple) {
      const seatNum = parseInt(seatId.slice(1));
      if (seatNum % 2 !== 1) return; // Only allow click on first seat of the pair

      const secondSeat = `${seatId[0]}${seatNum + 1}`;
      const isBothBooked = bookedSeatIds.has(seatId) || bookedSeatIds.has(secondSeat);
      if (isBothBooked) return;

      const pair = [seatId, secondSeat];
      const isSelected = selectedSeats.includes(seatId);

      setSelectedSeats((prev) =>
        isSelected
          ? prev.filter((s) => !pair.includes(s))
          : [...prev, ...pair]
      );
    } else {
      setSelectedSeats((prev) =>
        prev.includes(seatId)
          ? prev.filter((s) => s !== seatId)
          : [...prev, seatId]
      );
    }
  };

  const getSeatClass = (seat) => {
    if (bookedSeatIds.has(seat.id)) return "seat booked";
    if (selectedSeats.includes(seat.id)) return "seat selected";
    if (seat.isCouple) return "seat couple";
    return "seat regular";
  };

  const regularRows = allRowLabels.filter((label) => !coupleSeatRows.includes(label));
  const coupleRows = coupleSeatRows;

  const groupedRows = {
    regular: regularRows.map((label) => allSeats.filter((seat) => seat.row === label)),
    couple: coupleRows.map((label) => allSeats.filter((seat) => seat.row === label)),
  };

  function handleConfirm() {
    const existingData = JSON.parse(localStorage.getItem('booking'))
    const updatedData = {
      ...existingData,
      seats: selectedSeats,
      theaterName: state.theater.name,
      theaterLocation: state.theater.location,
      poster: state.movie.poster,
    }
    console.log(updatedData)
    localStorage.setItem('booking', JSON.stringify(updatedData))
    navigate("/contact", {
      state: {
        selectedSeats,
        movie: state.movie,
        moviePoster: state.movie.poster,
        date: state.date,
        time: state.time,
        theaterName: state.theater.name,
        theaterLocation: state.theater.location,
        theaterAC: state.theater.ac,
        totalPrice: selectedSeats.length * state.movie.price,
      }
    },)
  }

  return (
    <div className="seat-selection-container">
      <h2>🎭 Seat Selection</h2>

      <div className="booking-summary">
        <img src={state.movie.poster} alt={state.movie.title} className="poster-preview" />
        <div>
          <h3>🎬 {state.movie.title}</h3>
          <p>🏢 {state.theater.name}</p>
          <p>📍 {state.theater.location}</p>
          <p>🗓 {state.date}</p>
          <p>⏰ {state.time}</p>
          <p>💰 Rs.{state.movie.price}</p>

        </div>
      </div>

      <div className="legend">
        <span className="legend-box regular" /> Regular
        <span className="legend-box couple" /> Couple
        <span className="legend-box selected" /> Selected
        <span className="legend-box booked" /> Booked
      </div>

      <div className="seating-wrapper">
        <div className="section-title">🧍 Regular Seats</div>
        <div className="seating-grid">
          {groupedRows.regular.map((rowSeats, idx) => (
            <div key={idx} className="seat-row">
              <div className="row-label">{rowSeats[0].row}</div>
              {rowSeats.map((seat) => (
                <div
                  key={seat.id}
                  className={getSeatClass(seat)}
                  onClick={() => toggleSeat(seat.id)}
                >
                  {seat.col}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="section-title">💑 Couple Seats</div>
        <div className="seating-grid couple-section">
          {groupedRows.couple.map((rowSeats, idx) => (
            <div key={idx} className="seat-row">
              <div className="row-label">{rowSeats[0].row}</div>
              {rowSeats.map((seat, i) => {
                if (seat.col % 2 === 0) return null;
                const nextSeat = rowSeats[i + 1];
                const isBooked =
                  bookedSeatIds.has(seat.id) || bookedSeatIds.has(nextSeat.id);
                const isSelected =
                  selectedSeats.includes(seat.id) || selectedSeats.includes(nextSeat.id);
                return (
                  <div
                    key={seat.id}
                    className={`seat couple ${isSelected ? "selected" : ""} ${isBooked ? "booked" : ""
                      }`}
                    onClick={() => toggleSeat(seat.id)}
                  >
                    {seat.col}-{seat.col + 1}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <button
        className="confirm-button"
        disabled={selectedSeats.length === 0}
        onClick={handleConfirm}
      >
        Confirm Booking
      </button>
    </div>
  );
};

export default SeatSelection;
