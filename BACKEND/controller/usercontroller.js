const User=require("../models/user")

const registerUser=async(res,req)=>
{
    try{
        const{name,email,password,age}=req.body

        const user=new User({
            name,
            email,
            password,
            age
        })
        await user.save()

        res.status(200).json({
            success:true,
            message:"new user registered successfully",
            data:user
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"registration failed",
            data:error
        })
    }
}
module.export={registerUser}