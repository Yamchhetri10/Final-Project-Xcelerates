import mongoose from "mongoose";

const playerSchema = new mongoose.Schema({
  name: String,
  age: Number,
  position: String,
  team: String,
  goals: Number,
  assists: Number,
});

// Prevent model overwrite
export default mongoose.models.Player ||
  mongoose.model("Player", playerSchema);
