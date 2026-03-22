const express = require("express");
const morgan = require("morgan");
const app = express();

// Set EJS as the view engine
app.set("view engine", "ejs");

// Middleware
app.use(morgan("dev"));

// Route: Student Profile
app.get("/profile", (req, res) => {
  res.render("profile", {
    name: "Joshua",
    branch: "Computer Engineering",
    year: "SE",
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
