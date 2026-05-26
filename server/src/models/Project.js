import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    projectName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 120
    },
    repositoryUrl: {
      type: String,
      trim: true,
      default: ""
    },
    repositorySummary: {
      type: String,
      default: ""
    },
    detectedTechnologies: {
      type: [String],
      default: []
    },
    repositoryAnalysis: {
      fileCount: {
        type: Number,
        default: 0
      },
      frontendFramework: {
        type: String,
        default: "Unknown"
      },
      backendFramework: {
        type: String,
        default: "Unknown"
      },
      routes: {
        type: [
          {
            method: String,
            path: String,
            file: String
          }
        ],
        default: []
      },
      models: {
        type: [
          {
            name: String,
            file: String
          }
        ],
        default: []
      },
      services: {
        type: [
          {
            name: String,
            file: String
          }
        ],
        default: []
      },
      folderStructure: {
        type: [
          {
            folder: String,
            fileCount: Number
          }
        ],
        default: []
      },
      architectureSummary: {
        type: String,
        default: ""
      }
    },
    uploadedRepository: {
      originalName: String,
      storedName: String,
      path: String,
      size: Number,
      uploadedAt: Date
    }
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
