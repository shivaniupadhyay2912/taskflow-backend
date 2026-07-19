// const router=XPathExpression.Router();

// import {createTask,
//     getTasks,
//     getTask,
//     updateTask,
//     deleteTask,
//     toggleTask,
//     geStats}from "../controller/taskController.js";

//     import { protect } from "../middleware/authmiddleware.js";

//     router.use(protect);

//     router.get("/stats",getStats);

//     router.route("/").get(getTasks).post(createTask);

//     router.route("/:id").get(getTask).put(updateTask).put(upadteTask).delete(deleteTask);
//     router.patch("/:id/toggle",toggleTask);

//     export default router;


import express from "express";

import {
    createTask,
    getTasks,
    getTask,
    updateTask,
    deleteTask,
    toggleTask,
    getStats,
    getDeletedTasks,
    restoreTask
} from "../controller/taskController.js";

import protect from "../middleware/authmiddleware.js";

const router = express.Router();

// Every route below this line requires a valid JWT token
router.use(protect);

router.get("/stats", getStats);

router.get("/deleted", getDeletedTasks);

router
    .route("/")
    .get(getTasks)
    .post(createTask);

router
    .route("/:id")
    .get(getTask)
    .put(updateTask)
    .delete(deleteTask);

router.patch("/:id/toggle", toggleTask);
router.patch("/:id/restore", restoreTask);
export default router;