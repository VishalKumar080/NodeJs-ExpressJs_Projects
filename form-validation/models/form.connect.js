import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: String,
  useremail: String,
  userpass: String,
  userage: Number,
  usercity: String,
});

export const User = mongoose.model("User", userSchema);
