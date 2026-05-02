const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Products API
app.get("/products", (req, res) => {
  res.json([
    { id: 1, name: "Shoes", price: 1200 },
    { id: 2, name: "T-Shirt", price: 500 },
    { id: 3, name: "Watch", price: 2000 }
  ]);
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});