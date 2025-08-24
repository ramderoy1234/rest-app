import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  email: { type: String, required: true, unique: true },
  course: { type: String, required: true },
  enrolledDate: { type: Date, default: Date.now }
});

export default mongoose.model("Student", studentSchema);
