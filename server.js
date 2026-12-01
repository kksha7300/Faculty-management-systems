const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const app = express();
app.use(express.json());

// frontend files (html, css, js) are inside public folder
app.use(express.static(path.join(__dirname, "public")));

// routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/departments", require("./routes/department"));
app.use("/api/designations", require("./routes/designation"));
app.use("/api/subjects", require("./routes/subject"));
app.use("/api/faculty", require("./routes/faculty"));

// connect to database and start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT, () => {
      console.log("Server started on port " + process.env.PORT);
    });
  })
  .catch((err) => {
    console.log("DB connection error:", err.message);
  });