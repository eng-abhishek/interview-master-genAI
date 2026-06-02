const blackListTokenModel = require("../models/blacklist.model")
const jwt = require("jsonwebtoken")

const authMiddleware = async (req,res,next) => {
  
  try{

   const raw_token =  req.header('authorization');

  if(!raw_token){
    return res.status(400).json({message:"token is required"});
  }

     const token = raw_token.split(" ")[1];

    if(!token){
        return res.status(400).json({message:"Unauthorize user"});
    }
    
     const isTokenBlackList = await blackListTokenModel.findOne({token})
     
     if(isTokenBlackList){
      return res.status(400).json({message:"your token is expired"})
     }

     const decode = jwt.verify(token,process.env.JWT_SECRET)

     req.user = decode;
     next();

  }catch(err){
  
   return res.status(400).json({message:err.message})

  }
}

module.exports = authMiddleware;
