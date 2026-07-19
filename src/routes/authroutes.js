import express from "express";
import {getMe,loginUser,registerUser} from "../controller/authcontroller.js";
import protect from "../middleware/authmiddleware.js";



const router=express.Router();
router.post("/register",registerUser);
router.post("/login",loginUser);

router.get("/me",protect,getMe);

export default router;