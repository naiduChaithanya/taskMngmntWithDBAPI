const Task = require('../models/task');

// create a task
exports.createTask = async (req, res, next) => {
    try {
        const task = await Task.create(req.body);
        res.status(201).json(task)
    }catch(error){
        next(error);
    }
};

// get all tasks
exports.getTasks = async (req, res, next) => {
    try { 
        const tasks = await Task.find();
        res.status(200).json(tasks);
    }catch(error){
        next(error);
    }
};

// update a task
exports.updateTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!task) return res.status(404).json({ message : "Task not found" });
        res.status(200).json(task)
    }catch(error){
        next(error);
    }
};

// delete a task
exports.deleteTask = async (req, res, next) => {
    try { 
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) return res.status(404).json({ message : "Task not found" });
        res.status(200).json({ message: "Task deleted successfully" })
    }catch(error){
        next(error);
    }
}