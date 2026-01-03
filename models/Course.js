import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema({
  title: String,
  content: String
});

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, default: "https://via.placeholder.com/400" },
    price: { type: Number, required: true },
    lessons: [lessonSchema]
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema);
