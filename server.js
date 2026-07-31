const express = require("express");

const db = require("./config/database");
const itemRoutes = require("./routes/items");
require("dotenv").config();

const app = express();  

app.use(express.json());
app.use("/api/items", itemRoutes);
app.get("/", (req, res) => {
    res.send("IEEE Inventory Management System API Running 🚀");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});