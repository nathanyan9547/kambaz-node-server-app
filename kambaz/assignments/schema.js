import mongoose from "mongoose";
const assignmentSchema = new mongoose.Schema({
    _id: String,
    title: String,
    desc: String,
    from: String,
    due: String,
    until: String,
    points: Number,
    course: String,
  },
  { collection: "assignments" }
);
export default assignmentSchema;