import mongoose from "mongoose";

const problemSchema = new mongoose.Schema({
  title: String,
  description: String,
  difficulty: {
    type: String,
    enum: ["easy", "medium", "hard"],
    default: "easy",
  },
  examples: [
    {
      input: [mongoose.Schema.Types.Mixed],
      output: mongoose.Schema.Types.Mixed,
    },
  ],
  testCases: [
    {
      input: [mongoose.Schema.Types.Mixed],
      expectedOutput: mongoose.Schema.Types.Mixed,
    },
  ],
});

export default mongoose.model("Problem", problemSchema);
