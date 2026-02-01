import foodModel from "../models/food.model.js";
import { uploadToCloudinary } from "../services/storage.js";
import { v4 as uuidv4 } from "uuid";

export const createFood = async (req, res) => {
  try {
    console.log(req.body);
    console.log(req.file);

    // Upload image to Cloudinary
    const fileUpload = await uploadToCloudinary(req.file.path);

    // Save in DB
    const foodItem = await foodModel.create({
      name: req.body.name,
      description: req.body.description,
      video: req.body.video,
      foodpartner: req.body.foodpartner,
      image: fileUpload,
      foodId: uuidv4(),
    });

    res.status(201).json({
      success: true,
      message: "Food created successfully",
      foodItem,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};


export const getfoodItem = async (req, res) => {
  try {
    const foodItem = await foodModel.find(); // get all foods

    res.status(200).json({
      message: "Food items fetched successfully",
      foodItem,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
