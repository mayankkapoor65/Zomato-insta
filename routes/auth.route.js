import express from "express";
import { registerUser , loginUser,logoutUser, registerFoodPartner,loginFoodPartner,logoutFoodPartner } from "../controllers/auth.controller.js";

const router = express.Router();

/// user auth APIs
router.post("/user/register",registerUser)
router.post("/user/login", loginUser)
router.get("/user/logout", logoutUser)

// food partner auth APIs

router.post("/foodpartner/register", registerFoodPartner)
router.post("/foodpartner/login", loginFoodPartner)
router.get("/foodpartner/logout", loginFoodPartner)

export default router;

