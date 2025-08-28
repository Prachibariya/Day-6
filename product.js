const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json()); // Parse JSON
app.use(cors());         // Allow frontend access

// ✅ Connect MongoDB (Local or Atlas)
mongoose.connect("mongodb+srv://rndprabhu455:FUBT2wbYRWWHDyVu@cluster0.w43ae.mongodb.net/usersDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ Mongo Error:", err));

// -------- Product Schema & Model --------
//
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  categoryId: { type: String, required: true },
});
const Product = mongoose.model("Product", productSchema);


// -------- Product Routes --------
//

// ➕ Create product
// ➕ Create single OR multiple products
app.post("/products", async (req, res) => {
  try {
    if (Array.isArray(req.body)) {
      // If request body is an array → bulk insert
      const products = await Product.insertMany(req.body);
      res.status(201).json(products);
    } else {
      // If request body is a single object → insert one
      const newProduct = new Product(req.body);
      await newProduct.save();
      res.status(201).json(newProduct);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 📥 Get all products
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// 📥 Get single product by id
app.get("/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✏️ Update product by id
app.put("/products/:id", async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id, req.body, { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Product not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ❌ Delete product by id
app.delete("/products/:id", async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted" });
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
