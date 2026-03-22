const express = require("express");
const app = express();

// Set EJS as the view engine
app.set("view engine", "ejs");

// GET request
app.get("/", (req, res) => {
  res.render("index", {
    name: "John",
    course: "Computer Engineering",
    age: 20,
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
