import express from "express";
import {authMiddleware} from "../middleware/auth.middleware.js";
import { createFood, getfoodItem } from "../controllers/food.controller.js";
import upload from "../middleware/multer.js";

const router = express.Router();

// POST /api/food (protected + file upload)
router.post("/", authMiddleware, upload.single("image"), createFood);

// get /api/food 
router.get("/", authMiddleware, getfoodItem);

export default router;
