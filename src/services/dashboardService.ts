import API from "./api";

// ==========================================
// TYPES
// ==========================================

export interface AttendanceRecord {
  name: string;
  roll_no: string;
  time: string | null;
  status: "Present" | "Late" | "Absent";
}

export interface DashboardSummary {
  totalStudents: number;
  present: number;
  late: number;
  absent: number;
  faceScans: number;
}

export interface DashboardResponse {
  success: boolean;
  summary: DashboardSummary;
  records: AttendanceRecord[];
}

// ==========================================
// FETCH DASHBOARD DATA
// ==========================================

export const fetchDashboardStats = async (): Promise<DashboardResponse> => {
  const res = await API.get("/dashboard");
  return res.data;
};