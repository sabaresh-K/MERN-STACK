const express=require("express");
const router=express.Router();
const {addTask,getTask,deleteTask,updateTask}=require("../controller/taskcontroller")
const authmiddleware=require("../middleware/authmiddleware")

router.post("/addtask",
    authmiddleware,
    addTask
)
router.get("/gettask",
    authmiddleware,
    getTask
)
router.delete("/deletetask/:id",
    authmiddleware,
    deleteTask
)
router.put("/updatetask/:id",
    authmiddleware,
    updateTask
)



module.exports=router; 