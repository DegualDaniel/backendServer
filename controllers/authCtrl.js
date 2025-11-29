 const Auth = require("../models/authModel")
 const jwt = require("jsonwebtoken")
 const bcrypt= require("bcryptjs")
 
 
 const handleLogin1 = async( req, res) => {
    return res.status(200).json({
        message: "login successful"
    })
 }

const verification = async (req, res) => {
   return res.status(200).json({
      message: "verification successful"
   })
}

const handleProgress = async(req, res) => {
   return res.status(200).json({
      message: "Processing..."
   })
}

// HANDLE REGISTER 
const handleRegister = async (res, req)=>{
   const {email, password, name} = req.body

   if(!email || !password || !name) {
      return res.status(404).json({
         message:"All fields are required!"
      })
   }

   const existingUser = await Auth.findOne({email})
   if(existingUser){
      return res.status(400).json({
         message:"User already exists! Please login"
      })
   } 

   const hashPassword = await bcrypt.hash(password, 12)

   const newUser = new Auth({email, password, name})

   await newUser.save()

   return res.status(200).json({
      message:"User Registration Successful",
      user: {email, name}
   })

}


//    LOGIN USER
const handleLoginn = async (req, res)=> {
   const {email, password} = req.body

if(!email || !password){
   return res.status(400).json({
      message:"All fields are required!"
   })
}
const user = await Auth.findOne({email})

if(!user){
   return res.status(404).json({
      message:"User Account not found!"
   })
}
const isMatch = await bcrypt.compare(password, user.password)
if(!isMatch){
   return res.status(400).json({
      message:"Invaild email or password!"
   })
}

const ACCESS_TOKEN = jwt.sign(
   {id: user._id},
   process.env.ACCESS_TOKEN,
   {expiresIn: "7d"}
) 

   return res.status(200).json({
      message: "Login Successful",
      ACCESS_TOKEN,
      user
   })
}



// FORGET PASSWORD

const handleForgotPassword = async(req, res)=>{
   const {email} = req.body

   if(!email){
      return res.status(400).json({
         message:"Please enter email"
      })

   }
   const user = await Auth.findOne({email})
   if(!user){
      return res.status(404).json({
         message:"User account does not exist!"
      })
   }

   const token = jwt.sign(
   {id: user._id},
   process.env.ACCESS_TOKEN,
   {expiresIn: "7d"}
   )
   // send an email to user 

   res.status(200).json({
      message:"Please check you email"
   })



}






 module.exports={
    handleLoginn                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         q]
 }