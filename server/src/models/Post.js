import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    content: { type: String, required: true, trim: true },
    author: { type: String, default: 'Anonymous', trim: true }
  },
  { timestamps: true }
);

export default mongoose.model('Post', postSchema);
