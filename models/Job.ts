import mongoose from "mongoose";

const JobSchema = new mongoose.Schema({
  role: String,
  company: String,
  tags: [String],
  column: String,
  userId: String,
});

export default mongoose.models.Job ||
  mongoose.model("Job", JobSchema);