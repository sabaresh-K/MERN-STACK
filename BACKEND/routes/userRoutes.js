const express=require("express");
const router=express.Router();

const{getUsers, getuserbyid, updateuserprofile}=require("../controller/usercontroller")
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

router.patch("/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
)
module.exports=router; 
