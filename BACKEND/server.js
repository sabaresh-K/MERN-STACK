
const dns=require("node:dns")
dns.setServers(["8.8.8.8","1.1.1.1"])


const express=require("express")
const cors=require("cors")
const connectDB = require("./config/db")
const dotenv=require("dotenv")
const limiter=require("./middleware/ratelimitmiddleware")
dotenv.config()
connectDB()
const app = express()


const allowedorigins=[
    "http://localhost:5173","https://mern-stack-3sgh.vercel.app"
]

const corsOptions={
    origin:function(origin,callback)
    {
        if(!origin)
        {
            return callback(null,true)
        }
        if(allowedorigins.includes(origin))
        {
            return callback(null,true)
        }
        else{
            return callback(new Error("Not allowed by cors"))
        }
    },
    methods:["GET","PUT","POST","PATCH","DELETE"],
    AllowedHeader:["content-type","Authorization"]
}
app.use(cors(corsOptions))
app.use(express.json())
const taskRoutes = require("./routes/taskroutes")
const userRoutes=require("./routes/userRoutes")
const authRoutes=require("./routes/authRoutes")
const errormiddleware = require("./middleware/errormiddleware")
app.use(limiter)
app.use("/api/users",limiter,userRoutes)
app.use("/api/auth",limiter,authRoutes)
app.use("/api/tasks", taskRoutes)
app.use(errormiddleware)

app.listen(5000,()=>
{
    console.log("the backend is running on the port 5000")
})
