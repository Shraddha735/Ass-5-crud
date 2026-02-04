const connectDB = require("./config/db");
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const bikeRoutes = require("./routes/bikeRoutes");

dotenv.config();

const app = express();

//Middleware
app.use(express.json());
app.use(cors());

app.use("/api/bikes", bikeRoutes);

connectDB();

//Test route
app.get("/", (req, res) => {
    res.send("E-Bike Inventory Backend is Running");
});

const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});