import mongoose from "mongoose";

const JobSchema = new mongoose.Schema(
  {
    role: String,
    company: String,
    tags: [String],
    column: String,
  },
  { timestamps: true }
);

export default mongoose.models.Job || mongoose.model("Job", JobSchema);
