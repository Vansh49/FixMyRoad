import mongoose from "mongoose";

const historySchema = new mongoose.Schema(
  {
    status: {
      type: String,
      required: true,
      enum: ["submitted", "in_progress", "resolved"],
    },
    note: { type: String, required: true, trim: true, maxlength: 240 },
    changedAt: { type: Date, required: true },
  },
  { _id: false },
);

const complaintSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, immutable: true },
    title: { type: String, required: true, trim: true, minlength: 4, maxlength: 120 },
    description: { type: String, required: true, trim: true, minlength: 10, maxlength: 1000 },
    locationLabel: { type: String, required: true, trim: true, minlength: 3, maxlength: 2000 },
    latitude: { type: Number, required: true, min: -90, max: 90 },
    longitude: { type: Number, required: true, min: -180, max: 180 },
    imageUrl: { type: String, default: null, maxlength: 300 },
    severity: { type: String, required: true, enum: ["low", "medium", "high"] },
    status: {
      type: String,
      required: true,
      enum: ["submitted", "in_progress", "resolved"],
      default: "submitted",
      index: true,
    },
    reporterId: { type: String, required: true, index: true },
    departmentId: { type: String, default: null, index: true },
    createdAt: { type: Date, required: true },
    updatedAt: { type: Date, required: true },
    history: { type: [historySchema], required: true },
  },
  { id: false },
);

complaintSchema.index({ createdAt: -1 });
complaintSchema.index({ reporterId: 1, status: 1, createdAt: -1 });

export const Complaint = mongoose.model("Complaint", complaintSchema, "complaints");
