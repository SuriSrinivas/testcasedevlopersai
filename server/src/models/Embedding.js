import mongoose from "mongoose";

const embeddingSchema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true
    },
    generationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Generation",
      index: true
    },
    embedding: {
      type: [Number],
      required: true
    },
    content: {
      type: String,
      required: true
    },
    metadata: {
      generationType: String,
      testingGoal: String,
      feedbackStatus: String,
      rating: Number
    }
  },
  { timestamps: true }
);

export default mongoose.model("Embedding", embeddingSchema);
