import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";
import { demoReports, demoUsers } from "./demoData.js";

export async function createStore() {
  const users = new Map();
  for (const user of demoUsers) {
    users.set(user.email, {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      passwordHash: await bcrypt.hash(user.password, 10),
    });
  }

  const reports = new Map(
    demoReports.map((report) => {
      const copy = structuredClone(report);
      delete copy.departmentId;
      return [copy.id, copy];
    }),
  );

  return {
    async findUserByEmail(email) {
      return users.get(email.toLowerCase()) ?? null;
    },
    async createUser({ name, email, passwordHash }) {
      if (users.has(email)) return null;
      const user = {
        id: randomUUID(),
        name,
        email,
        role: "citizen",
        passwordHash,
      };
      users.set(email, user);
      return user;
    },
    async listReports({ reporterId, status, search }) {
      return [...reports.values()]
        .filter((report) => !reporterId || report.reporterId === reporterId)
        .filter((report) => !status || report.status === status)
        .filter(
          (report) =>
            !search ||
            `${report.title} ${report.description} ${report.locationLabel}`
              .toLowerCase()
              .includes(search),
        )
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .map((report) => structuredClone(report));
    },
    async findReportById(id) {
      const report = reports.get(id);
      return report ? structuredClone(report) : null;
    },
    async createReport(input) {
      const now = new Date().toISOString();
      const report = {
        ...input,
        id: randomUUID(),
        status: "submitted",
        createdAt: now,
        updatedAt: now,
        history: [
          { status: "submitted", note: "Report received", changedAt: now },
        ],
      };
      reports.set(report.id, report);
      return structuredClone(report);
    },
    async updateReportStatus(id, status, note) {
      const report = reports.get(id);
      if (!report) return null;
      const now = new Date().toISOString();
      report.status = status;
      report.updatedAt = now;
      report.history.push({ status, note, changedAt: now });
      return structuredClone(report);
    },
  };
}
