const express=require("express");
const router=express.Router();

const{getUsers, getuserbyid}=require("../controller/usercontroller")
const authmiddleware=require("../middleware/authmiddleware")
const authorizedrole=require("../middleware/rolemiddleware")

router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getUsers
)
router.get("/getuserbyid",
    authmiddleware,
    getuserbyid
)

module.exports=router; 
