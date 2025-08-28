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
// -------- Address Schema & Model --------
//
const addressSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  street: { type: String, required: true },
  city: { type: String, required: true },
  pincode: { type: String, required: true }
}, { timestamps: true });

const Address = mongoose.model("Address", addressSchema);

//
// -------- Address Routes --------
//

// ➕ Create address
app.post("/addresses", async (req, res) => {
  try {
    const newAddress = new Address(req.body);
    await newAddress.save();
    res.status(201).json(newAddress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📥 Get all addresses
app.get("/addresses", async (req, res) => {
  const addresses = await Address.find();
  res.json(addresses);
});

// 📥 Get single address by id
app.get("/addresses/:id", async (req, res) => {
  try {
    const address = await Address.findById(req.params.id);
    if (!address) return res.status(404).json({ message: "Address not found" });
    res.json(address);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📥 Get addresses by userId
app.get("/addresses/user/:userId", async (req, res) => {
  try {
    const addresses = await Address.find({ userId: req.params.userId });
    res.json(addresses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✏️ Update address by id
app.put("/addresses/:id", async (req, res) => {
  try {
    const updated = await Address.findByIdAndUpdate(
      req.params.id, req.body, { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Address not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ❌ Delete address by id
app.delete("/addresses/:id", async (req, res) => {
  try {
    const deleted = await Address.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Address not found" });
    res.json({ message: "Address deleted" });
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
