const mongoose = require("mongoose")

const blackListTokenSchema = new mongoose.Schema({
       token:{
        type:String,
        require:[true,"tokaen is required for blacklisted"]
       }
},{
  timestamps:true
});

const tokenBlackListModel = mongoose.model("tokenBlackList",blackListTokenSchema)

module.exports = tokenBlackListModel;