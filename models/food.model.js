import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    video: {        // fixed spelling
      type: String,
      required: true,
    },
    description: {
      type: String,
      trim: true,
    },
    foodpartner: {
      type: mongoose.Types.ObjectId,
      ref: "FoodPartner", // Make sure this matches your food partner model
    },
  },
  { timestamps: true }
);

// Avoid re-registering model in dev
const foodModel = mongoose.models.Food || mongoose.model("Food", foodSchema);

export default foodModel;
