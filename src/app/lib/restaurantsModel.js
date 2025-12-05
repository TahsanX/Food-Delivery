import mongoose from "mongoose";

const { Schema } = mongoose;

const restaurantSchema = new Schema({
  name: String,
});

// Prevent model overwrite when hot reloading
export const RestaurantModel =
  mongoose.models.Restaurant_App ||
  mongoose.model("Restaurant_App", restaurantSchema);
