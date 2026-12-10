const Task = require("../models/tasks")




const addTask = async (req, res, next)=>{
    try{
        const{title,description,dueDate}=req.body
        if(!title ||!description)
        {
            return res.status(400).json({
                success:false,
                message:"the title and description both are required"
            })
        }
    const task = await Task.create({
    title,
    description,
    dueDate,
    user: req.user.id
})
return res.status(200).json({
    success: true,
    message: "Task added successfully",
     data: tasks
})

    }
    catch(error)
    {
        next(error);
    }
}


const getTask=async(req,res,next)=>{
    try{
const tasks=await Task.find({user:req.user.id})
if(!tasks)
{
    return res.status(404).json({
        success: false,
        message: "No tasks found"
    })
}
return res.status(200).json({
    success: true,
    message: "Tasks retrieved successfully",
   data: tasks
})

    }
    catch(error)
    {
        next(error)
    }
}


const deleteTask=async(req,res,next)=>{
    try{
        const {id}=req.params
        if(!id)
        {
            return res.status(400).json({
                success:false,
                message:"the task id is required"
            })
        }
       const task = await Task.findOneAndDelete({ _id: id, user: req.user.id })
        if(!task)
        {
            return res.status(404).json({
                success:false,
                message:"no task found"
            })
        }
        return res.status(200).json({
            success:true,
            message:"the task deleted successfully"
        })
    }
    catch(error)
    {
        next(error)
    }
}

const updateTask=async(req,res,next)=>{
        try{

            const {id}=req.params
            const {title,description,dueDate}=req.body

            if(!id )
            {
                return res.status(400).json({
                    success:false,
                    message:"the task id is required"
                })
            }
            const update={}
            if(title!==undefined) update.title=title
            if(description!==undefined) update.description=description
            if(dueDate!==undefined) update.dueDate=dueDate

            const updatedTask = await Task.findOneAndUpdate(
             { _id: id, user: req.user.id },
            update,
            {
                 new: true,
                  runValidators: true 
                }
)
            if(!updatedTask)
            {
                return res.status(404).json({
                    success:false,
                    message:"no task found"
                })
            }
            return res.status(200).json({
                success:true,
                message:"the task updated successfully",
                 data: updatedTask
            })

        }catch(error)
        {
            next(error)
        }
    }
module.exports = { addTask ,getTask, deleteTask,updateTask}