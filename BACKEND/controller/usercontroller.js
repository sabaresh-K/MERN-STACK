const User = require("../models/user")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const dotenv=require("dotenv")
dotenv.config()
const registerUser = async(req, res) =>{
    try{


        const { name, email, password, age} = req.body

    // if(!name||!email||!password||!age)
    // {
    //     res.status(400).json({
    //         success:false,
    //         message:"all fields are required"
    //     })
    // }

            
        
    const existinguser= await User.findOne({email})
        console.log(existinguser)
            if(existinguser)
            {       
                 return res.status(409).json({
                    success:false,
                    message:"user already exists",
                    data:email
                })
            }
     const    hashedpassword=await bcrypt.hash(password,14)
        const data = new User({
            name,
            email,
            password:hashedpassword,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
   
        if(error.response==="ValidationError")
        {
            return res.status(400).json({
                success:false,
                message:error.message
            })
        }
        
        if(error.code===11000)
        {
            return res.status(409).json({
                success:false,
                message:error.message
            })
        }
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error.message
        })
    }
}

const loginUser=async(req,res)=>{
try{
const {email,password}=req.body
const user=await User.findOne({email})
if(!user)
{
    return res.status(400).json({
        success:false,
        message:"the user not found"
    })
}
const ismatch=await bcrypt.compare(password,user.password)
if (!ismatch) {
  return res.status(400).json({
    success: false,
    message: "the password is wrong"
  });
}


const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES }
    );

return res.status(200).json({
    success:true,
    message:"the login successful",
    token:token,
    userdata:{
        name:user.name,
        email:user.email,
        id:user._id,
        password:user.password,
        age:user.age

    }
})

}
catch(error)
{
    console.log(error)
}
}

const getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
         res.status(200).json({
            success: true,
            message: "Data fetched",
            data: users
        });
    } catch (error) {
       
     res.status(500).json({
            success: false,
            message: "Failed to fetch data"
        });
    }
};



module.exports = {registerUser,loginUser,getUsers}