
const dotenv = require("dotenv").config()
const mongoose = require("mongoose")
const URI = process.env.MONGODB_URI

const connectTODB = async ()=>{
    await mongoose.connect(URI)
    .then(()=> console.log("Mongodb Connected!"))
}
module.exports = connectTODB