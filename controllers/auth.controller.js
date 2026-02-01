import UserModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import FoodPartnerModel from "../models/foodpartner.model.js";

// Generate JWT Token (keep OUTSIDE controller)
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
};

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please enter all fields" });
    }

    // Check if user already exists
    const userExists = await UserModel.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await UserModel.create({
      name,
      email,
      password: hashedPassword,
    });

    // Generate token
    const token = generateToken(user._id);

    //Set Cookie (Express way)
    res.cookie("token", token, {
      httpOnly: true, // cannot be accessed by JS (secure)
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    // Send response (no need to send token in JSON)
    return res.status(201).json({
      message: "User registered successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};



// LOGIN CONTROLLER
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    //  Check if user exists
    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    //  Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    //  Generate Token
    const token = generateToken(user._id); 

     // Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000,
    });

    // Send response
    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


// LOGOUT CONTROLLER
export const logoutUser = async (req, res) => {
  try {
    res.clearCookie("token");

    res.status(200).json({
      message: "Logout successful",
    });

  } catch (error) {
    console.error("Logout Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};



















// register food partner 


export const registerFoodPartner = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please enter all fields" });
    }

    const partnerExists = await FoodPartnerModel.findOne({ email });
    if (partnerExists) {
      return res.status(400).json({ message: "Food partner already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const foodPartner = await FoodPartnerModel.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = generateToken(foodPartner._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      message: "Food Partner registered successfully",
      partner: {
        id: foodPartner._id,
        name: foodPartner.name,
        email: foodPartner.email,
      },
    });

  } catch (error) {
    console.error("Food Partner Register Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// login food partner
export const loginFoodPartner = async (req, res) => {
  try {
    const { email, password } = req.body;

    //  Check if food partner exists
    const partner = await FoodPartnerModel.findOne({ email }).select("+password");
    if (!partner) {
      return res.status(400).json({ message: "Food Partner not found" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, partner.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    //  Generate Token
    const token = generateToken(partner._id);

    //  Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    // Send response
    res.status(200).json({
      message: "Food Partner login successful",
      token,
      partner: {
        id: partner._id,
        name: partner.name,
        email: partner.email,
      },
    });

  } catch (error) {
    console.error("Food Partner Login Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

//FOOD PARTNER LOGOUT 
export const logoutFoodPartner = async (req, res) => {
  try {
    res.clearCookie("token");

    res.status(200).json({
      message: "Food Partner logout successful",
    });

  } catch (error) {
    console.error("Food Partner Logout Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

