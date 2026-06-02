const { model } = require("mongoose")
const userModel = require("../models/user.model")
const blackListTokenModel = require("../models/blacklist.model")

const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");

/**
 * @route  registerUserController
 * @description Register a new user expected username and email 
 * @access Public
 */

async function registerUserController(req, res) {

   return res.json({userInfo:req.body});

  const { username, email, password } = req.body;
   
  // return res.json({username:username,email:email});

  if (!username || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Please provide username email and password"
    });
  }


  const isUserAlredyExistUser = await userModel.findOne({
    $or: [{ username }, { email }]
  })


  if (isUserAlredyExistUser) {
    return res.status(400).json({
      message: 'account alredy exist with this email is and username'
    });
  }

  const hashPassword = await bcrypt.hash(password, 10)

  const user = await userModel.create({
    username,
    email,
    password: hashPassword
  });

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  )

  res.cookie("token", token);

  return res.status(200).json({
    message: "User login Successfully",
    user: {
      id: user._id,
      email: user.email,
      username: user.username
    }
  })
}


async function loginUserController(req, res) {

  const { email, password } = req.body;
  const user = await userModel.findOne({ email });

  if (!user) {
    return res.status(400).json({
      message: "Invalid email and password"
    })
  }

  const isValidPassword = await bcrypt.compare(password, user.password)

  if (!isValidPassword) {
    return res.status(400).json({
      message: "email and password not valid"
    })
  }

  // if valid then again create token

   const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  )

  res.cookie("token", token);

  return res.status(200).json({
    message: "User login Successfully",
    user: {
      id: user._id,
      email: user.email,
      username: user.username
    },
    token:token
  });
}


const logout = async (req,res) => {
  
   const raw_token =  req.header('authorization');

  if(!raw_token){
    return res.status(400).json({message:"token is required"});
  }

     const token = raw_token.split(" ")[1];

     const balck_token= await blackListTokenModel.create({
         token
     });

    res.clearCookie("token");

    return res.status(200).json({massage:"User logout successfully.."})
}


const getMeController = async (req, res) => {
 
    const userId = req.user.id;
 
    const userInfo = await userModel.findOne({'_id':userId});

    res.status(200).json({user:userInfo});
}


module.exports = {
  registerUserController,
  loginUserController,
  logout,
  getMeController
}