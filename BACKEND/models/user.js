const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        minlength:[3,"the name must be minimun 3 letter"]
    },
    email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true

    },
    password:{
        type:String,
        required:true,
        minlength:[8,"the password  length  must be  minimum 8"]
    },
    age:{
        type:Number,
        min:[18,"the age must be above 18"]
    }
    ,role:{
        type:String,
        default:"user"
    },
   profilePhotoKey:{
        type:String,
        default:null
    }
})

module.exports = mongoose.model("User", userSchema);