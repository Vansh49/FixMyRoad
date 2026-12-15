import { randomUUID } from "node:crypto";
import { demoDepartment } from "./demoData.js";
import { seedDatabase } from "./seed.js";
import { Complaint } from "../models/Complaint.js";
import { Notification } from "../models/Notification.js";
import { User } from "../models/User.js";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function isDuplicateKey(error) {
  return error?.code === 11000;
}

function toUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    passwordHash: user.passwordHash,
  };
}

function toReport(report) {
  return {
    id: report.id,
    title: report.title,
    description: report.description,
    locationLabel: report.locationLabel,
    latitude: report.latitude,
    longitude: report.longitude,
    imageUrl: report.imageUrl ?? null,
    severity: report.severity,
    status: report.status,
    reporterId: report.reporterId,
    createdAt: report.createdAt,
    updatedAt: report.updatedAt,
    history: (report.history ?? []).map((entry) => ({
      status: entry.status,
      note: entry.note,
      changedAt: entry.changedAt,
    })),
  };
}

async function notify({ recipientId, complaintId, departmentId, type, title, message, createdAt }) {
  await Notification.create({
    id: randomUUID(),
    recipientId,
    complaintId,
    departmentId: departmentId ?? null,
    type,
    title,
    message: message.slice(0, 500),
    read: false,
    createdAt,
  });
}

async function notifySafely(payload) {
  try {
    await notify(payload);
  } catch (error) {
    console.error("Could not save notification:", error.message);
  }
}

export async function createMongoStore() {
  await seedDatabase();

  return {
    async findUserByEmail(email) {
      const user = await User.findOne({ email: email.toLowerCase() })
        .select("+passwordHash")
        .lean();
      return user ? toUser(user) : null;
    },

    async createUser({ name, email, passwordHash }) {
      try {
        const user = await User.create({
          id: randomUUID(),
          name,
          email,
          role: "citizen",
          passwordHash,
          departmentId: null,
        });
        return toUser(user.toObject({ virtuals: false }));
      } catch (error) {
        if (isDuplicateKey(error)) return null;
        throw error;
      }
    },

    async listReports({ reporterId, status, search } = {}) {
      const filter = {};
      if (reporterId) filter.reporterId = reporterId;
      if (status) filter.status = status;
      if (search) {
        const pattern = new RegExp(escapeRegex(search), "i");
        filter.$or = [
          { title: pattern },
          { description: pattern },
          { locationLabel: pattern },
        ];
      }

      const reports = await Complaint.find(filter).sort({ createdAt: -1 }).lean();
      return reports.map(toReport);
    },

    async findReportById(id) {
      if (typeof id !== "string" || id.length === 0 || id.length > 80) return null;
      const report = await Complaint.findOne({ id }).lean();
      return report ? toReport(report) : null;
    },

    async createReport(input) {
      const now = new Date();
      const report = await Complaint.create({
        id: randomUUID(),
        title: input.title,
        description: input.description,
        locationLabel: input.locationLabel,
        latitude: input.latitude,
        longitude: input.longitude,
        imageUrl: input.imageUrl ?? null,
        severity: input.severity,
        status: "submitted",
        reporterId: input.reporterId,
        departmentId: demoDepartment.id,
        createdAt: now,
        updatedAt: now,
        history: [{ status: "submitted", note: "Report received", changedAt: now }],
      });

      const saved = toReport(report.toObject());
      await notifySafely({
        recipientId: saved.reporterId,
        complaintId: saved.id,
        departmentId: demoDepartment.id,
        type: "report_received",
        title: "Report received",
        message: "Report received",
        createdAt: now,
      });

      try {
        const officers = await User.find({ role: "officer" }).select("id").lean();
        await Promise.all(
          officers.map((officer) =>
            notifySafely({
              recipientId: officer.id,
              complaintId: saved.id,
              departmentId: demoDepartment.id,
              type: "report_received",
              title: "New road report",
              message: `${saved.title} was submitted at ${saved.locationLabel}.`.slice(0, 500),
              createdAt: now,
            }),
          ),
        );
      } catch (error) {
        console.error("Could not notify officers:", error.message);
      }

      return saved;
    },

    async updateReportStatus(id, status, note) {
      const now = new Date();
      const report = await Complaint.findOneAndUpdate(
        { id },
        {
          $set: { status, updatedAt: now },
          $push: { history: { status, note, changedAt: now } },
        },
        { new: true, runValidators: true },
      ).lean();
      if (!report) return null;

      await notifySafely({
        recipientId: report.reporterId,
        complaintId: report.id,
        departmentId: report.departmentId,
        type: "status_updated",
        title: "Report status updated",
        message: note,
        createdAt: now,
      });

      return toReport(report);
    },
  };
}
