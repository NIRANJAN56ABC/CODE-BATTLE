import mongoose from "mongoose";

const matchSchema = new mongoose.Schema({
  roomId:     { type: String, required: true },
  players:    [{ username: String, socketId: String }],
  winner:     { type: String, default: null }, // username or null for draw
  problem:    { title: String, difficulty: String },
  duration:   { type: Number, default: 0 }, // seconds
  outcome:    { type: String, enum: ["winner", "timeout", "forfeit"], default: "winner" },
}, { timestamps: true });

export default mongoose.model("Match", matchSchema);
