import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, immutable: true },
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      minlength: 2,
      maxlength: 20,
    },
    description: { type: String, required: true, trim: true, maxlength: 500 },
    city: { type: String, required: true, trim: true, maxlength: 80 },
  },
  { id: false, timestamps: true },
);

export const Department = mongoose.model("Department", departmentSchema, "departments");
