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

const updateuserprofile=async(req,res,next)=>{
    try{
        const{id,name,email,age}=req.body

        if(id===undefined)
        {
            return res.status(400).json({
                success:false,
                message:"the user id required "
            })
        }

        const update={}
        if(name!==undefined) update.name=name;
        if(email!==undefined) update.email=email;
        if(age!==undefined) update.age=age;



        if(Object.keys(update).length===0)
        {
            return res.status(400).json({
                success:false,
                message:"no  new updates are made"||"no valid fields are updated"
            })
        }

        const updateduser=User.findByIdAndUpdate(
            id,
            update,{
                new:true,
                runValidators:true
            }
        ).select("-password")

        if(!updateduser)
        {
            return res.status(404).json({
                success:false,
                message:"no user found"
            })
        }
        res.status(200).json({
            success:true,
            message:"the new data updated successfully"
        })

    }catch(error)
    {
        next(error);
    }
}
module.exports = {getUsers,getuserbyid,updateuserprofile}