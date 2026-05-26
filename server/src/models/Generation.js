import mongoose from "mongoose";

const generationSchema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    generationType: {
      type: String,
      enum: ["unit", "integration", "api", "edge-case", "validation", "negative", "mixed"],
      default: "mixed"
    },
    testingGoal: {
      type: String,
      required: true,
      trim: true
    },
    codeSnippet: {
      type: String,
      default: ""
    },
    instructions: {
      type: String,
      default: ""
    },
    generatedContent: {
      type: String,
      required: true
    },
    qualityScore: {
      type: Number,
      default: 0
    },
    feedback: {
      status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending"
      },
      rating: {
        type: Number,
        min: 0,
        max: 5,
        default: 0
      },
      comment: {
        type: String,
        default: ""
      }
    }
  },
  { timestamps: true }
);

export default mongoose.model("Generation", generationSchema);
