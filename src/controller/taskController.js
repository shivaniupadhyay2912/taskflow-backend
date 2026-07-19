import asyncHandler from "express-async-handler";
import Task from "../model/task.model.js";


export const findOwnedTask = async (taskId, userId, res) => {
    const task = await Task.findById(taskId);

    if (!task) {
        res.status(404);
        throw new Error("Task not found");
    }

    if (task.user.toString() !== userId.toString()) {
        res.status(403);
        throw new Error("Not authorized to access this task");
    }

    return task;
};


export const createTask = asyncHandler(async (req, res) => {
    const {
        title,
        description,
        dueDate,
        priority,
        category,
        status
    } = req.body;

    const task = await Task.create({
        title,
        description,
        dueDate,
        priority,
        category,
        status,
        user: req.user.id
    });

    res.status(201).json({
        success: true,
        task
    });
});


export const getTasks = asyncHandler(async (req, res) => {
    const {
        status,
        priority,
        search,
        sort
    } = req.query;

    const query = {
        user: req.user.id,
        isDeleted: false
    };

    if (status) {
        query.status = status;
    }

    if (priority) {
        query.priority = priority;
    }

    if (search) {
        query.title = {
            $regex: search,
            $options: "i"
        };
    }

    let sortBy = "-createdAt";

    if (sort === "oldest") {
        sortBy = "createdAt";
    }

    if (sort === "dueDate") {
        sortBy = "dueDate";
    }

    if (sort === "priority") {
        sortBy = "priority";
    }

    const tasks = await Task.find(query).sort(sortBy);

    res.status(200).json({
        success: true,
        count: tasks.length,
        tasks
    });
});


export const getTask = asyncHandler(async (req, res) => {
    const task = await findOwnedTask(
        req.params.id,
        req.user.id,
        res
    );

    res.status(200).json({
        success: true,
        task
    });
});


export const updateTask = asyncHandler(async (req, res) => {
    await findOwnedTask(
        req.params.id,
        req.user.id,
        res
    );

    const task = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true
        }
    );

    res.status(200).json({
        success: true,
        task
    });
});


export const deleteTask = asyncHandler(async (req, res) => {
    const task = await findOwnedTask(
        req.params.id,
        req.user.id,
        res
    );

    task.isDeleted = true;
    task.deletedAt = new Date();

    await task.save();

    res.status(200).json({
        success: true,
        message: "Task moved to trash successfully"
    });
});


export const toggleTask = asyncHandler(async (req, res) => {
    const task = await findOwnedTask(
        req.params.id,
        req.user.id,
        res
    );

    task.completed = !task.completed;

    task.status = task.completed
        ? "Done"
        : "TO-DO";

    await task.save();

    res.status(200).json({
        success: true,
        message: "Task status updated",
        task
    });
});


export const getStats = asyncHandler(async (req, res) => {
    const userId = req.user.id;

    const total = await Task.countDocuments({
        user: userId,
        isDeleted: false
    });

    const completed = await Task.countDocuments({
        user: userId,
        completed: true,
        isDeleted: false
    });

    const pending = total - completed;

    const overdue = await Task.countDocuments({
        user: userId,
        completed: false,
        isDeleted: false,
        dueDate: {
            $lt: new Date()
        }
    });

    res.status(200).json({
        success: true,
        total,
        completed,
        pending,
        overdue
    });
});


export const getDeletedTasks = asyncHandler(async (req, res) => {
    const tasks = await Task.find({
        user: req.user.id,
        isDeleted: true
    }).sort("-deletedAt");

    res.status(200).json({
        success: true,
        count: tasks.length,
        tasks
    });
});


export const restoreTask = asyncHandler(async (req, res) => {
    const task = await Task.findOne({
        _id: req.params.id,
        user: req.user.id,
        isDeleted: true
    });

    if (!task) {
        res.status(404);
        throw new Error("Deleted task not found");
    }

    task.isDeleted = false;
    task.deletedAt = null;

    await task.save();

    res.status(200).json({
        success: true,
        message: "Task restored successfully",
        task
    });
});