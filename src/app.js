const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middlewares
const allowedOrigins = [
  "https://hollust-bank.vercel.app/", // Replace with your frontend's production URL
  "http://localhost:5173", // Add this for local testing if needed
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g., mobile apps, Postman)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    credentials: true,
  }),
);

app.use(express.json());

// Routes
const blogRoutes = require("./routes/blogRoutes");
const userRoutes = require("./routes/userRoutes");
app.use("/api/blogs", blogRoutes);
app.use("/api/users", userRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Backend is running...");
});

module.exports = app;
