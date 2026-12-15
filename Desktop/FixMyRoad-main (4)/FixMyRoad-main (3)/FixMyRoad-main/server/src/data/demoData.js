export const demoUsers = [
  {
    id: "demo-citizen",
    name: "Aarav Sharma",
    email: "citizen@civic.local",
    password: "Citizen123!",
    role: "citizen",
  },
  {
    id: "demo-officer",
    name: "Mira Kapoor",
    email: "officer@civic.local",
    password: "Officer123!",
    role: "officer",
    departmentId: "dept-roads",
  },
];

export const demoDepartment = {
  id: "dept-roads",
  name: "Roads and Infrastructure",
  code: "ROADS",
  description:
    "Maintains Chandigarh roads and responds to citizen road reports.",
  city: "Chandigarh",
};

export const demoReports = [
  {
    id: "report-1001",
    title: "Deep pothole near the school crossing",
    description:
      "A deep pothole is forming beside the pedestrian crossing. It is difficult to see after sunset.",
    locationLabel: "Sector 17, Chandigarh",
    latitude: 30.7339,
    longitude: 76.7794,
    imageUrl: null,
    severity: "high",
    status: "in_progress",
    reporterId: "demo-citizen",
    departmentId: "dept-roads",
    createdAt: "2026-10-19T09:30:00.000Z",
    updatedAt: "2026-10-21T10:00:00.000Z",
    history: [
      {
        status: "submitted",
        note: "Report received",
        changedAt: "2026-10-19T09:30:00.000Z",
      },
      {
        status: "in_progress",
        note: "Repair team assigned",
        changedAt: "2026-10-21T10:00:00.000Z",
      },
    ],
  },
  {
    id: "report-1002",
    title: "Road surface damaged after the bus stop",
    description:
      "Several broken patches are causing vehicles to swerve into the next lane.",
    locationLabel: "Sector 22, Chandigarh",
    latitude: 30.75,
    longitude: 76.78,
    imageUrl: null,
    severity: "medium",
    status: "submitted",
    reporterId: "demo-citizen",
    departmentId: "dept-roads",
    createdAt: "2026-10-22T13:10:00.000Z",
    updatedAt: "2026-10-22T13:10:00.000Z",
    history: [
      {
        status: "submitted",
        note: "Report received",
        changedAt: "2026-10-22T13:10:00.000Z",
      },
    ],
  },
  {
    id: "report-1003",
    title: "Small pothole on the residential lane",
    description:
      "A small but growing pothole near the corner. Please include it in routine maintenance.",
    locationLabel: "Sector 15, Chandigarh",
    latitude: 30.72,
    longitude: 76.78,
    imageUrl: null,
    severity: "low",
    status: "resolved",
    reporterId: "demo-citizen",
    departmentId: "dept-roads",
    createdAt: "2026-10-14T08:45:00.000Z",
    updatedAt: "2026-10-20T15:20:00.000Z",
    history: [
      {
        status: "submitted",
        note: "Report received",
        changedAt: "2026-10-14T08:45:00.000Z",
      },
      {
        status: "in_progress",
        note: "Repair team assigned",
        changedAt: "2026-10-17T11:00:00.000Z",
      },
      {
        status: "resolved",
        note: "Repair completed",
        changedAt: "2026-10-20T15:20:00.000Z",
      },
    ],
  },
  {
    id: "report-1004",
    title: "Damaged road at the market entrance",
    description:
      "A wide broken section of road is collecting water and affecting two-wheelers.",
    locationLabel: "Sector 34, Chandigarh",
    latitude: 30.74,
    longitude: 76.8,
    imageUrl: null,
    severity: "high",
    status: "submitted",
    reporterId: "demo-citizen",
    departmentId: "dept-roads",
    createdAt: "2026-10-24T07:15:00.000Z",
    updatedAt: "2026-10-24T07:15:00.000Z",
    history: [
      {
        status: "submitted",
        note: "Report received",
        changedAt: "2026-10-24T07:15:00.000Z",
      },
    ],
  },
];
