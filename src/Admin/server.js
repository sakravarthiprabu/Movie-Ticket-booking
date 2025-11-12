const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/movieticket', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ MongoDB Error", err));

// Mongoose Models
const Movie = mongoose.model('Movie', new mongoose.Schema({
  title: String,
  poster: String,
  rating: String,
  price: Number
}));

const User = mongoose.model('Users', new mongoose.Schema({
  name: String,
  email: String
}));

const Booking = mongoose.model('bookings', new mongoose.Schema({
  userId: String,
  movieId: String,
  seats: Number,
  time: String
}));

const Confirmation = mongoose.model('Confirmation', new mongoose.Schema({
  bookingId: String,
  status: String
}));

// Routes
app.get('/api/movies', async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
});

app.get('/api/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.get('/api/bookings', async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings);
});

app.get('/api/confirmations', async (req, res) => {
  const confirmations = await Confirmation.find();
  res.json(confirmations);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
