const express = require("express");
const dotenv = require('dotenv').config();
const mongoose = require("mongoose");
const authRoutes = require("./routes/authroute");
const connectTODB = require("./Config/db");

const app = express()


app.use(express.json())

const PORT= process.env.PORT || 8080

app.listen(PORT, () => {
    connectTODB()
    console.log(`Express sever running on ${PORT} `)
});


app.use(authRoutes);




