const mongoose = require("mongoose");

let restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Restaurant name is required"],
      unique: [true, "Restaurant name must be unique"],
    },
    cloudinaryImageId: { type: String },
    locality: { type: String },
    areaName: { type: String },
    costForTwo: { type: String },
    cuisines: [String],
    avgRating: { type: Number },
    parentId: { type: String },
    avgRatingString: { type: String },
    totalRatingsString: { type: String },
    nextCloseTime: { type: String },
    opened: {
      type: Boolean,
      default: true,
      enum: {
        values: [true, false],
        message: "Opened must be true or false",
      },
    },
  },
  {
    timestamps: true,
  }
);

const Restaurants = mongoose.model("restaurants", restaurantSchema);

module.exports = Restaurants;