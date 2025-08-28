const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// ✅ Connect MongoDB
mongoose.connect("mongodb+srv://rndprabhu455:FUBT2wbYRWWHDyVu@cluster0.w43ae.mongodb.net/usersDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ Mongo Error:", err));

//
// -------- Review Schema & Model --------
//
const reviewSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  productId: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  comment: { type: String }
});
const Review = mongoose.model("Review", reviewSchema);

//
// -------- Review Routes --------
//

// ➕ Create review
app.post("/reviews", async (req, res) => {
  try {
    const newReview = new Review(req.body);
    await newReview.save();
    res.status(201).json(newReview);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📥 Get all reviews
app.get("/reviews", async (req, res) => {
  const reviews = await Review.find();
  res.json(reviews);
});

// 📥 Get single review by id
app.get("/reviews/:id", async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: "Review not found" });
    res.json(review);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✏️ Update review by id
app.put("/reviews/:id", async (req, res) => {
  try {
    const updated = await Review.findByIdAndUpdate(
      req.params.id, req.body, { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Review not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ❌ Delete review by id
app.delete("/reviews/:id", async (req, res) => {
  try {
    const deleted = await Review.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Review not found" });
    res.json({ message: "Review deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//
// -------- Start Server --------
//
app.listen(5000, () => {
  console.log("🚀 Server running at http://localhost:5000");
});
