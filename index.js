const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ 1. Connect to MongoDB Atlas
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ 2. Create Mongoose Schema & Model
const eventSchema = new mongoose.Schema({
  name: String,
  startDate: String,
});

const Event = mongoose.model("Event", eventSchema);

// ✅ 3. API Routes

// Get all events
app.get("/events", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

// Add new event
app.post("/events", async (req, res) => {
  try {
    const { name, startDate } = req.body;
    const newEvent = new Event({ name, startDate });
    await newEvent.save();
    res.status(201).json(newEvent);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete event by id
app.delete("/events/:id", async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Event deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
