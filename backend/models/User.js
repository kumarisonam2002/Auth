import mongoose from "mongoose";

// This defines the shape of our User data in MongoDB
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});

// Create the model from the schema
const User = mongoose.model("User", userSchema);

export default User;
