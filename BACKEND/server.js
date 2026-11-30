const express=require("express")
const cors=require("cors")
const connectDB = require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()
const app = express()
app.use(cors())
app.use(express.json())

app.get("/api/get",(req,res)=>{
    res.status(200).json({
        message:"ok success"
    })

})
app.listen(5000,()=>
{
    console.log("the backend is running on the port 5000")
})
