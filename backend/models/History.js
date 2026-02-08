import mongoose from "mongoose";

const historySchema = new mongoose.Schema(
  {
    email: String,
    prompt: String,
    response: String,
    type: {
        type: String,
        default: 'text',
        enum: ['text', 'image']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
  },
  { timestamps: true }
);

export default mongoose.model("History", historySchema);
