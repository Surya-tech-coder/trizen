const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Product = require('./models/Product');

const app = express();
app.use(cors());
app.use(express.json());

// -------------------- CONFIG --------------------
const PORT = process.env.PORT || 5000;

// IMPORTANT: Use your actual Mongo Atlas connection string
const MONGO_URI = process.env.MONGO_URI;

// -------------------- CONNECT TO MONGO --------------------
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    const dbName = mongoose.connection.name;
    console.log("✅ Connected to MongoDB Atlas");
    console.log("📦 Database Name:", dbName);
  })
  .catch(err => {
    console.error("❌ MongoDB connection error:", err.message);
  });
// -------------------- ROUTES --------------------

// Test DB Connection
app.get("/test-db", async (req, res) => {
  try {
    const count = await Product.countDocuments();
    res.json({ message: "DB Connected", totalProducts: count });
  } catch (err) {
    res.status(500).json({ error: "DB NOT connected", details: err.message });
  }
});

// Get Products (limit to 50)
app.get('/products', async (req, res) => {
  try {
    const products = await Product.find().limit(50).lean();
    console.log("Fetched products:", products.length);
    res.json(products);
  } catch (err) {
    console.error("Error fetching products:", err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/test-db', async (req, res) => {
  try {
    const count = await Product.countDocuments();
    res.json({ message: "DB Connected", totalProducts: count });
  } catch (err) {
    res.status(500).json({ error: "DB NOT connected", details: err.message });
  }
});


// Search Products
app.get('/search', async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    if (!q) return res.json([]);

    const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const results = await Product.find({ name: regex }).limit(5).lean();
    res.json(results);

  } catch (err) {
    console.error("Search error:", err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// -------------------- START SERVER --------------------
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
