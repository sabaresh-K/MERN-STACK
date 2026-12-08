const raetelimit=require("express-rate-limit")

const limiter=raetelimit({
    windowMs:1*60*1000,
    limit:100,
    message:{
        success:false,
        message:"too many requests try after sometime"
    },
    standardHeaders:"draft-8",
    legacyHeaders:false
})

module.exports=limiter