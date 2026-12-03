const User = require("../models/user")
const jwt=require("jsonwebtoken")
const dotenv=require("dotenv")
dotenv.config()

const getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
         res.status(200).json({
            success: true,
            message: "Data fetched",
            data: users
        });
    } catch (error) {
next(error)
        };
    }


const getuserbyid=async(req,res)=>
 {
    try{
const userdata=await User.findById(req.user.id).select("-password")
res.status(200).json({
    success:true,
    message:"data fetched successfully",
    data:userdata
})
}
    catch(error)
    {
next(error)
}
    }
 
module.exports = {getUsers,getuserbyid}