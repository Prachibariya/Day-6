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
// -------- OrderItem Schema & Model --------
//
const orderItemSchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  productId: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 }
}, { timestamps: true });

const OrderItem = mongoose.model("OrderItem", orderItemSchema);

//
// -------- OrderItem Routes --------
//

// ➕ Create order item
app.post("/order-items", async (req, res) => {
  try {
    const newItem = new OrderItem(req.body);
    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📥 Get all order items
app.get("/order-items", async (req, res) => {
  const items = await OrderItem.find();
  res.json(items);
});

// 📥 Get single order item by id
app.get("/order-items/:id", async (req, res) => {
  try {
    const item = await OrderItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Order item not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📥 Get all items by orderId
app.get("/order-items/order/:orderId", async (req, res) => {
  try {
    const items = await OrderItem.find({ orderId: req.params.orderId });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✏️ Update order item by id
app.put("/order-items/:id", async (req, res) => {
  try {
    const updated = await OrderItem.findByIdAndUpdate(
      req.params.id, req.body, { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Order item not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ❌ Delete order item by id
app.delete("/order-items/:id", async (req, res) => {
  try {
    const deleted = await OrderItem.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Order item not found" });
    res.json({ message: "Order item deleted" });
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
