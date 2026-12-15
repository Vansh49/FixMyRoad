import bcrypt from "bcryptjs";
import { demoDepartment, demoReports, demoUsers } from "./demoData.js";
import { Complaint } from "../models/Complaint.js";
import { Department } from "../models/Department.js";
import { Notification } from "../models/Notification.js";
import { User } from "../models/User.js";

function notificationId(reportId, recipientId, changedAt) {
  return `notice-${reportId}-${recipientId}-${new Date(changedAt).getTime()}`;
}

export async function seedDatabase() {
  await Department.updateOne(
    { id: demoDepartment.id },
    { $setOnInsert: demoDepartment },
    { upsert: true, runValidators: true },
  );

  for (const user of demoUsers) {
    const exists = await User.exists({ email: user.email });
    if (exists) continue;
    const passwordHash = await bcrypt.hash(user.password, 10);
    await User.create({
      id: user.id,
      name: user.name,
      email: user.email,
      passwordHash,
      role: user.role,
      departmentId: user.departmentId ?? null,
    });
  }

  await User.updateOne(
    {
      id: "demo-officer",
      $or: [{ departmentId: null }, { departmentId: { $exists: false } }],
    },
    { $set: { departmentId: demoDepartment.id } },
  );

  for (const report of demoReports) {
    const exists = await Complaint.exists({ id: report.id });
    if (!exists) {
      await Complaint.create({
        ...report,
        createdAt: new Date(report.createdAt),
        updatedAt: new Date(report.updatedAt),
        history: report.history.map((entry) => ({
          ...entry,
          changedAt: new Date(entry.changedAt),
        })),
      });
    }

    for (const entry of report.history) {
      const type = entry.status === "submitted" ? "report_received" : "status_updated";
      const title =
        entry.status === "submitted" ? "Report received" : "Report status updated";
      await Notification.updateOne(
        {
          id: notificationId(report.id, report.reporterId, entry.changedAt),
        },
        {
          $setOnInsert: {
            id: notificationId(report.id, report.reporterId, entry.changedAt),
            recipientId: report.reporterId,
            complaintId: report.id,
            departmentId: report.departmentId,
            type,
            title,
            message: entry.note,
            read: entry.status === "resolved",
            createdAt: new Date(entry.changedAt),
          },
        },
        { upsert: true, runValidators: true },
      );
    }
  }
}
