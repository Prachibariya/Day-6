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
// -------- Payment Schema & Model --------
//
const paymentSchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  amount: { type: Number, required: true },
  method: { type: String, required: true }, // credit_card, paypal, upi, etc.
  status: { type: String, default: "pending" } // pending, completed, failed, refunded
}, { timestamps: true });

const Payment = mongoose.model("Payment", paymentSchema);

//
// -------- Payment Routes --------
//

// ➕ Create payment
app.post("/payments", async (req, res) => {
  try {
    const newPayment = new Payment(req.body);
    await newPayment.save();
    res.status(201).json(newPayment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📥 Get all payments
app.get("/payments", async (req, res) => {
  const payments = await Payment.find();
  res.json(payments);
});

// 📥 Get single payment by id
app.get("/payments/:id", async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);
    if (!payment) return res.status(404).json({ message: "Payment not found" });
    res.json(payment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📥 Get payments by orderId
app.get("/payments/order/:orderId", async (req, res) => {
  try {
    const payments = await Payment.find({ orderId: req.params.orderId });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✏️ Update payment by id
app.put("/payments/:id", async (req, res) => {
  try {
    const updated = await Payment.findByIdAndUpdate(
      req.params.id, req.body, { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Payment not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ❌ Delete payment by id
app.delete("/payments/:id", async (req, res) => {
  try {
    const deleted = await Payment.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Payment not found" });
    res.json({ message: "Payment deleted" });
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
