const mongoose = require("mongoose")

const authSchema = mongoose.Schema({
    email: {type:string, required:true},
    pasword: {type:string, required:true},
    name: {type:string, required:true},
})


const Auth = mongoose.model("Auth", authSchema)

module.exports = Auth