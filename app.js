const express = require("express");
const path = require("path");
require("dotenv").config();

const studentRoutes = require("./routes/studentRoutes");
const teacherRoutes = require("./routes/teacherRoutes");

const app = express();


// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Static files
app.use(express.static(path.join(__dirname, "public")));


// API Routes
app.use("/api/students", studentRoutes);
app.use("/api/teachers", teacherRoutes);


// Home page
app.get("/", (req, res) => {

    res.sendFile(
        path.join(__dirname, "public", "index.html")
    );

});


// Server
const PORT = 3000;

app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

});