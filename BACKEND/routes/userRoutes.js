const express=require("express");
const router=express.Router();

const{getUsers, getuserbyid, updateuserprofile,uploadProfilePhoto,getProfilePhoto}=require("../controller/usercontroller")
const authmiddleware=require("../middleware/authmiddleware")
const authorizedrole=require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadimagemiddleware");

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


router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);

router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);

module.exports=router; 
