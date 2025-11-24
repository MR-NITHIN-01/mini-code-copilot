require("dotenv").config();  // Loads .env file

const express = require("express");
const cors = require("cors");
const { generateCodeHandler } = require("./codeGenerator");

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Backend is running successfully!" });
});

// Main API Route
app.post("/api/generate", generateCodeHandler);

// Read PORT from .env
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Backend running at: http://localhost:${PORT}`);
});
