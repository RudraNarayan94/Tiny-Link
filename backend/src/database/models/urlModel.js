import mongoose from "mongoose";

const urlSchema = new mongoose.Schema(
  {
    shortCode: {
      type: String,
      sparse: true,
      unique: true,
      index: true,
    },

    longUrl: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    clickCount: {
      type: Number,
      default: 0,
    },

    lastAccessedAt: {
      type: Date,
      default: null,
    },

    expiresAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: {
      createdAt: "createdAt",
      updatedAt: false,
    },
  }
);

const Url = mongoose.model("Url", urlSchema);

export default Url;