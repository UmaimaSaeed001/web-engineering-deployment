
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 120000, stock: 5 },
  { id: 2, name: "Mobile", category: "Electronics", price: 50000, stock: 10 },
  { id: 3, name: "Keyboard", category: "Accessories", price: 2500, stock: 15 },
  { id: 4, name: "Mouse", category: "Accessories", price: 1200, stock: 20 },
  { id: 5, name: "Monitor", category: "Electronics", price: 35000, stock: 7 },
  { id: 6, name: "Headphones", category: "Accessories", price: 4500, stock: 12 }
];

app.get("/", (req, res) => {
  res.send("Backend API is running.");
});

app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});
