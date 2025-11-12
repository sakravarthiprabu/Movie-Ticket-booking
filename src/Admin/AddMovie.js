import React, { useEffect, useState } from "react";
import { FaUser, FaFilm, FaCheckCircle } from "react-icons/fa";

const ViewDetails = () => {
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [confirmations, setConfirmations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [usersRes, bookingsRes, confirmationsRes] = await Promise.all([
          fetch("http://localhost:5000/api/users"),
          fetch("http://localhost:5000/api/bookings"),
          fetch("http://localhost:5000/api/confirmations"),
        ]);

        if (!usersRes.ok || !bookingsRes.ok || !confirmationsRes.ok) {
          throw new Error("Failed to fetch one or more resources");
        }

        const usersData = await usersRes.json();
        const bookingsData = await bookingsRes.json();
        const confirmationsData = await confirmationsRes.json();

        setUsers(Array.isArray(usersData) ? usersData : []);
        setBookings(Array.isArray(bookingsData) ? bookingsData : []);
        setConfirmations(Array.isArray(confirmationsData) ? confirmationsData : []);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch data:", err);
        setError(err.message);
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <div className="text-center text-lg mt-10 text-blue-600">Loading data from server...</div>;
  if (error) return <div className="text-center text-red-500 font-semibold mt-10">Error: {error}</div>;

  return (
    <div className="p-8 max-w-6xl mx-auto font-sans">
      <h1 className="text-3xl font-bold mb-6 text-center text-indigo-700">🎟️ Movie Booking Details Dashboard</h1>

      {/* USERS SECTION */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <FaUser className="mr-2 text-blue-500" /> Users
        </h2>
        {users.length === 0 ? (
          <p className="text-gray-500">No users found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {users.map((user) => (
              <div key={user._id} className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition">
                <p className="text-sm text-gray-600">📧 Email:</p>
                <p className="font-medium text-indigo-600">{user.email}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* BOOKINGS SECTION */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <FaFilm className="mr-2 text-green-500" /> Bookings
        </h2>
        {bookings.length === 0 ? (
          <p className="text-gray-500">No bookings found.</p>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking._id} className="bg-gray-100 p-4 rounded-lg shadow hover:bg-gray-200 transition">
                <p><strong>👤 User:</strong> {booking.userName}</p>
                <p><strong>🎬 Movie:</strong> {booking.movieTitle}</p>
                <p><strong>📅 Date:</strong> {booking.date}</p>
                <p><strong>🕒 Time:</strong> {booking.time}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CONFIRMATIONS SECTION */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <FaCheckCircle className="mr-2 text-purple-500" /> Confirmations
        </h2>
        {confirmations.length === 0 ? (
          <p className="text-gray-500">No confirmations found.</p>
        ) : (
          <div className="space-y-4">
            {confirmations.map((conf) => (
              <div key={conf._id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md">
                <p><strong>👤 User:</strong> {conf.userName}</p>
                <p><strong>📧 Email:</strong> {conf.email}</p>
                <p><strong>🎬 Movie:</strong> {conf.movieTitle}</p>
                <p><strong> Theatre name:</strong> {conf.theaterName}</p>
                <p><strong>📅 Date:</strong> {conf.date}</p>
                <p><strong>💺 Seats:</strong> {conf.seats?.join(", ")}</p>
                <p><strong>💰 Total:</strong> ₹{conf.totalAmount}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ViewDetails;
