import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcrypt";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/movieticket", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error("MongoDB connection error:", err));

/* ===== User Model ===== */
const userSchema = new mongoose.Schema({
  email: { type: String, unique: true },
  password: String,
});
const User = mongoose.model("User", userSchema);

/* ===== Booking Model ===== */
const bookingSchema = new mongoose.Schema({
  userName: String,
  movieTitle: String,
  date: String,
  time: String,
});
const Booking = mongoose.model("Booking", bookingSchema);

/* ===== Confirmation Model ===== */
const confirmationSchema = new mongoose.Schema({
  userName: String,
  email: String,
  phone: String,
  movieTitle: String,
  moviePoster: String,
  theaterName: String,
  theaterLocation: String,
  theaterAC: Boolean,
  date: String,
  time: String,
  seats: [String],
  paymentId: String,
  ticketPrice: Number,
  canteenPrice: Number,
  totalAmount: Number,
});
const Confirmation = mongoose.model("Confirmation", confirmationSchema);

/* ===== User Routes ===== */
// Register
app.post("/api/register", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) return res.status(400).json({ message: "Email and password required" });

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ email, password: hashedPassword });
    await newUser.save();

    res.json({ status: "success", message: "User registered" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.json({ status: "error", message: "User not found" });

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.json({ status: "error", message: "Invalid password" });

    res.json({ status: "success", message: "Login successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get all users
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ===== Booking Routes ===== */
// Save booking
app.post("/api/book", async (req, res) => {
  const { userName, movieTitle, date, time } = req.body;

  try {
    const booking = new Booking({ userName, movieTitle, date, time });
    await booking.save();
    res.status(200).json({ message: "Booking saved successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Failed to save booking", error });
  }
});

// Get all bookings
app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find({});
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ===== Confirmation Routes ===== */
// Save confirmation
app.post("/api/confirm", async (req, res) => {
  try {
    const confirmation = new Confirmation(req.body);
    await confirmation.save();
    res.status(200).json({ message: "Confirmation saved successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Error saving confirmation", error });
  }
});

// Get all confirmations
app.get("/api/confirmations", async (req, res) => {
  try {
    const confirmations = await Confirmation.find({});
    res.json(confirmations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ===== Server Start ===== */
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
