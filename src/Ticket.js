import React, { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "./Ticket.css";

const TicketPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const ticketRef = useRef();

  const {
    moviePoster = "",
    theaterAC = false,
  } = location.state || {};

  const book = JSON.parse(localStorage.getItem("booking")) || {};

  const bookingDate = book.date ? new Date(Object.values(book.date)[0]) : new Date();
  const bookingTime = book.time ? Object.values(book.time)[0] : "N/A";
  const cant = book.canteen_amount || 0;

  const formattedDate = bookingDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const seats = book.seats || [];
  const price = book.price || 0;
  const isAC = book.theaterAC ?? theaterAC;

   const calculatePrice = () => {
    const pricePerTicket = book.price || 0;
    return book.seats.length * pricePerTicket;
  };

  const totCost = calculatePrice();

  const handleDownloadPDF = async () => {
    const element = ticketRef.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`ticket_${book.movie || "movie"}.pdf`);
  };

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <div className="ticket-page-container">
      <h2>🎟️ Your Movie Ticket</h2>

      <div className="ticket" ref={ticketRef}>
        <div className="ticket-left">
          {book.poster || moviePoster ? (
            <img
              src={book.poster || moviePoster}
              alt={book.movie || "Movie"}
              className="ticket-poster"
            />
          ) : (
            <div className="no-poster">No Poster</div>
          )}
        </div>

        <div className="ticket-right">
          <h4>User Details</h4>
          <p><strong>Name:</strong> {book.userName || "N/A"}</p>
          <p><strong>Email:</strong> {book.email || "N/A"}</p>
          <p><strong>Phone:</strong> {book.phone || "N/A"}</p>

          <hr />
          <h4>Theater Details</h4>
          <p><strong>Name:</strong> {book.theaterName || "N/A"}</p>
          <p><strong>Location:</strong> {book.theaterLocation || "N/A"}</p>
          <p><strong>Type:</strong> {isAC ? "AC" : "Non-AC"}</p>

          <hr />
          <h4>Movie Details</h4>
          <p><strong>Movie Name:</strong> {book.movie || "N/A"}</p>
          
          <p><strong>Date:</strong> {formattedDate}</p>
          <p><strong>Time:</strong> {bookingTime}</p>
          <p><strong>Seats:</strong> {seats.join(", ") || "N/A"}</p>
          <p><strong>Total Ticket Price:</strong> ₹{totCost}</p>
          <p><strong>Canteen Price:</strong> ₹{cant}</p>
          <p><strong>Total Price:</strong> ₹{price * seats.length + cant}</p>

          <hr />
          {/* <QRCode
            value={`Ticket for ${book.userName} - ${book.movie}`}
            size={80}
          /> */}
        </div>
      </div>

      <div className="ticket-buttons">
        <button className="btn-download" onClick={handleDownloadPDF}>
          📥 Download Ticket
        </button>
        <button className="btn-home" onClick={handleGoHome}>
          🏠 Go to Home
        </button>
      </div>
    </div>
  );
};

export default TicketPage;
