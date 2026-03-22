const express = require("express");
const morgan = require("morgan");

const app = express();

// Middleware
app.use(morgan("dev"));
app.use(express.json());

// 1️⃣ GET /
app.get("/", (req, res) => {
  res.send("Welcome to the Express Server");
});

// 2️⃣ GET /about
app.get("/about", (req, res) => {
  res.send("Name: Joeshrun Dethe\nRoll No: 07\nCourse: Computer Engineering");
});

// 3️⃣ GET /contact
app.get("/contact", (req, res) => {
  res.send("Email: jeshrun@gmail.com");
});

// 4️⃣ POST /register
app.post("/register", (req, res) => {
  res.status(201).send("Created");
});

// 5️⃣ PUT /update
app.put("/update", (req, res) => {
  res.status(200).send("Updated");
});

// Server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
