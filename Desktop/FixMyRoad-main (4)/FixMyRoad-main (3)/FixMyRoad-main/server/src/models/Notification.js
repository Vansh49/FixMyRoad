import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, immutable: true },
    recipientId: { type: String, required: true, index: true },
    complaintId: { type: String, required: true, index: true },
    departmentId: { type: String, default: null },
    type: {
      type: String,
      required: true,
      enum: ["report_received", "status_updated"],
    },
    title: { type: String, required: true, trim: true, maxlength: 140 },
    message: { type: String, required: true, trim: true, maxlength: 500 },
    read: { type: Boolean, required: true, default: false },
    createdAt: { type: Date, required: true },
  },
  { id: false },
);

notificationSchema.index({ recipientId: 1, createdAt: -1 });

export const Notification = mongoose.model(
  "Notification",
  notificationSchema,
  "notifications",
);
