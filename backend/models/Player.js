import mongoose from "mongoose";

const playerSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  wins:     { type: Number, default: 0 },
  losses:   { type: Number, default: 0 },
  draws:    { type: Number, default: 0 },
}, { timestamps: true });

playerSchema.virtual("total").get(function () {
  return this.wins + this.losses + this.draws;
});

playerSchema.virtual("winRate").get(function () {
  const total = this.wins + this.losses + this.draws;
  return total === 0 ? 0 : Math.round((this.wins / total) * 100);
});

export default mongoose.model("Player", playerSchema);
