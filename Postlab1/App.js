const express = require("express");
const morgan = require("morgan");

const app = express();

// Middleware
app.use(morgan("dev")); // logs requests
app.use(express.urlencoded({ extended: true })); // reads form data

// Serve static files
app.use(express.static("public"));

// Handle form submission
app.post("/submit", (req, res) => {
  const { studentName, branch, year } = req.body;

  res.send(`
    <h2>Submitted Information</h2>
    Student Name: ${studentName}<br>
    Branch: ${branch}<br>
    Year: ${year}
  `);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
