const User = require('../models/userModel')
const jwt = require('jsonwebtoken')
// Logic for Register

exports.userRegister = async (req, res) => {
    try {
      const { username, email, password } = req.body
  
      const existingUser = await User.findOne({ email })
  
      if (existingUser) {
        res.status(402).json("User already exist")
      }
  
      const newUser = new User({ username, email, password })
      await newUser.save()
      res.status(200).json({message: "Registration Successful",newUser})
  
    } catch (err) {
       res.status(500).json(err)
    }
  }

exports.userLogin = async(req,res)=>{
  console.log("Inside login function");
    const{email,password} = req.body

    try{
        const existingUser = await User.findOne({email})
        if(existingUser){
          if(existingUser.password==password){
            const token = jwt.sign({userMail:existingUser.email,role:existingUser.role},process.env.jwtKey)
            console.log(token);
            res.status(200).json({message: "Login Successful",existingUser,token})
          }else{
            res.status(401).json("Incorrect Password")
          }
        }else{
            res.status(404).json("User Doesnt Exist. Click Register")

        }
    }catch(err){
        res.status(500).json(err)

    }
}
exports.googleLogin = async(req,res)=>{
  const {username,email,password,profile} = req.body
  try{
    const existingUser = await User.findOne({email})
    if(existingUser){
      const token = jwt.sign({userMail:existingUser.email,role:existingUser.role},process.env.jwtKey)
      console.log(token);
      res.status(200).json({message: "Login Successful",existingUser,token})
    }else{
      const newUser = new User({username, email, password, profile})
      await newUser.save()
      const token  =jwt.sign({userMail:newUser.email,role:newUser.role},process.env.jwtKey)
      console.log(token);
      res.status(200).json({message: "Login Successful",existingUser:newUser,token})
    }
  }catch(err){
    res.status(500).json(err)
  }
  
}

exports.getUsers=async(req,res)=>{
  try{
      const allUsers =await User.find({role:{$ne:"Admin"}})
      res.status(200).json(allUsers)
  }catch(err){
      res.status(500).json("ERROR"+err)
  }
}