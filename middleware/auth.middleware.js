import foodModel from "../models/food.model.js";
import jwt from "jsonwebtoken";
import UserModel from "../models/user.model.js";

 export const authMiddleware = async (req, res, next) => {
  try {
    // Get token from cookies, headers, or query
    const token =
      req.cookies?.token ||
      req.header("Authorization")?.replace("Bearer ", "") ||
      req.query.token;

    // If no token
    if (!token) {
      return res.status(401).json({
        message: "Please login first",
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find food partner / user by ID
    const foodPartner = await foodModel.findById(decoded.id);

    if (!foodPartner) {
      return res.status(404).json({ message: "User not found" });
    }

    // Attach to request
    req.foodPartner = foodPartner;
    req.user = decoded;

    next(); // Continue request
  } catch (err) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

 export const authUserMiddleware = async (req, res, next) => {
  try {
    // Get token from cookies
    const token = req.cookies?.token;

    // If no token
    if (!token) {
      return res.status(401).json({
        message: "Please login first",
      });
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find user in DB
    const user = await UserModel.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Attach user to request
    req.user = user;

    // Continue to next middleware/controller
    next();
  } catch (error) {
    console.error("Auth Error:", error);
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

