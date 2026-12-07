const raetelimit=require("express-rate-limit")

const limiter=raetelimit({
    windowsMs:1*60*1000,
    limit:5,
    message:{
        success:false,
        message:"too many requests try after sometime"
    },
    standardHeaders:"draft-8",
    legacyHeaders:false
})

module.exports=limiter