import { useQuery } from "@tanstack/react-query";
import StatsCard from "@/components/StatsCard";
import AttendanceTable from "@/components/AttendanceTable";
import { Users, CheckCircle2, Clock, Camera } from "lucide-react";
import { fetchDashboardStats } from "@/services/dashboardService";

// ================= TYPES =================
type AttendanceStatus = "present" | "absent" | "late";
type AttendanceMethod = "face" | "qr" | "manual";

interface BackendAttendanceRecord {
  name: string;
  time: string | null;
  status: string;
}

interface DashboardResponse {
  success: boolean;
  summary: {
    totalStudents: number;
    present: number;
    late: number;
    absent: number;
    faceScans: number;
  };
  records: BackendAttendanceRecord[];
}

interface AttendanceTableRecord {
  id: string;
  studentName: string;
  rollNo: string;
  date: string;
  time: string;
  method: AttendanceMethod;
  status: AttendanceStatus;
}

export default function FacultyDashboard() {
  const { data, isLoading, isError } = useQuery<DashboardResponse>({
    queryKey: ["dashboard"],
    queryFn: fetchDashboardStats,
    refetchInterval: 10000,
  });

  if (isLoading) {
    return <div className="p-6">Loading dashboard...</div>;
  }

  if (isError || !data?.success) {
    return <div className="p-6 text-red-500">Failed to load dashboard</div>;
  }

  const summary = data.summary;

  // ✅ FIXED: backendRecords defined properly
  const backendRecords = data.records ?? [];

  const formattedRecords: AttendanceTableRecord[] =
    backendRecords.map((item, index) => {
      // Normalize status
      const statusRaw = item.status?.toLowerCase();
      let normalizedStatus: AttendanceStatus = "present";

      if (statusRaw === "absent") normalizedStatus = "absent";
      if (statusRaw === "late") normalizedStatus = "late";

      const normalizedMethod: AttendanceMethod = "face";

      return {
        id: String(index + 1),
        studentName: item.name,
        rollNo: "-",
        date: new Date().toISOString().split("T")[0],
        time: item.time ?? "-",
        method: normalizedMethod,
        status: normalizedStatus,
      };
    });

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold">Faculty Dashboard</h2>
        <p className="text-sm text-muted-foreground">
          Today's class attendance overview
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Students"
          value={summary.totalStudents}
          icon={<Users size={22} />}
        />

        <StatsCard
          title="Present"
          value={summary.present}
          icon={<CheckCircle2 size={22} />}
          variant="accent"
        />

        <StatsCard
          title="Late"
          value={summary.late}
          icon={<Clock size={22} />}
          variant="warning"
        />

        <StatsCard
          title="Face Scans"
          value={summary.faceScans}
          icon={<Camera size={22} />}
          variant="primary"
        />
      </div>

      <div>
        <h3 className="mb-4 text-sm font-semibold">
          Today's Attendance
        </h3>

        {formattedRecords.length > 0 ? (
          <AttendanceTable records={formattedRecords} />
        ) : (
          <div className="p-6 text-center text-muted-foreground border rounded-lg">
            No attendance records for today
          </div>
        )}
      </div>
    </div>
  );
}