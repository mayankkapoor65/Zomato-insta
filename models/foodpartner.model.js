import mongoose from "mongoose";


const foodPartnerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
   

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
     
    },
  },
  {
    timestamps: true,
  }
);


const FoodPartnerModel = mongoose.model("FoodPartner", foodPartnerSchema);

export default FoodPartnerModel;