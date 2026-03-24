import StatsCard from "@/components/StatsCard";
import {
  GraduationCap,
  TrendingUp,
  Users,
  Award,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";

// 🔹 API BASE
const API_BASE = "http://localhost:5000/api";

// 🔹 Fetch Students
const fetchStudents = async () => {
  const res = await fetch(`${API_BASE}/students`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to fetch students");
  return res.json();
};

// 🔹 Fetch Attendance
const fetchAttendance = async () => {
  const res = await fetch(`${API_BASE}/attendance`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to fetch attendance");
  return res.json();
};

export default function PrincipalDashboard() {
  const { data: students = [], isLoading: loadingStudents } = useQuery({
    queryKey: ["students"],
    queryFn: fetchStudents,
  });

  const { data: attendanceRecords = [], isLoading: loadingAttendance } =
    useQuery({
      queryKey: ["attendance"],
      queryFn: fetchAttendance,
    });

  if (loadingStudents || loadingAttendance) {
    return <div className="p-6">Loading dashboard...</div>;
  }

  // ===============================
  // 📊 BASIC STATS
  // ===============================

  const totalStudents = students.length;

  const totalDepartments = new Set(
    students.map((student: any) => student.department)
  ).size;

  // ===============================
  // 📅 TODAY ATTENDANCE
  // ===============================

  const today = new Date().toISOString().split("T")[0];

  const todayRecords = attendanceRecords.filter(
    (record: any) => record.date?.split("T")[0] === today
  );

  const presentToday = todayRecords.filter(
    (record: any) => record.status === "present"
  ).length;

  const overallAttendance =
    todayRecords.length > 0
      ? (presentToday / todayRecords.length) * 100
      : 0;

  // ===============================
  // 🏆 TOP DEPARTMENT (Dynamic)
  // ===============================

  const departmentMap: Record<string, { total: number; present: number }> = {};

  attendanceRecords.forEach((record: any) => {
    const dept = record.department;
    if (!departmentMap[dept]) {
      departmentMap[dept] = { total: 0, present: 0 };
    }
    departmentMap[dept].total += 1;
    if (record.status === "present") {
      departmentMap[dept].present += 1;
    }
  });

  const departmentStats = Object.keys(departmentMap).map((dept) => ({
    name: dept,
    attendance:
      departmentMap[dept].total > 0
        ? (departmentMap[dept].present /
            departmentMap[dept].total) *
          100
        : 0,
  }));

  const topDepartment =
    departmentStats.length > 0
      ? departmentStats.reduce((prev, current) =>
          prev.attendance > current.attendance ? prev : current
        )
      : null;

  // ===============================
  // 📊 Weekly Chart (Optional Static for Now)
  // ===============================

  const weeklyAttendance = [
    { day: "Mon", present: 85 },
    { day: "Tue", present: 88 },
    { day: "Wed", present: 82 },
    { day: "Thu", present: 90 },
    { day: "Fri", present: 78 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          Principal Dashboard
        </h2>
        <p className="text-sm text-muted-foreground">
          Institutional attendance overview
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Overall Attendance"
          value={`${overallAttendance.toFixed(1)}%`}
          icon={<TrendingUp size={22} />}
          variant="accent"
        />

        <StatsCard
          title="Departments"
          value={totalDepartments.toString()}
          icon={<GraduationCap size={22} />}
          variant="primary"
        />

        <StatsCard
          title="Total Enrolled"
          value={totalStudents.toString()}
          icon={<Users size={22} />}
        />

        <StatsCard
          title="Top Department"
          value={topDepartment?.name ?? "-"}
          subtitle={
            topDepartment
              ? `${topDepartment.attendance.toFixed(1)}% avg attendance`
              : undefined
          }
          icon={<Award size={22} />}
        />
      </div>

      {/* Charts + Department Breakdown */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Weekly Attendance Chart */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 text-sm font-semibold text-foreground">
            Weekly Trend
          </h3>

          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={weeklyAttendance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="present" fill="#14b8a6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Department Attendance */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-6 text-sm font-semibold text-foreground">
            Department Attendance
          </h3>

          <div className="space-y-5">
            {departmentStats.map((dept) => (
              <div key={dept.name}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">
                    {dept.name}
                  </span>
                  <span className="text-muted-foreground">
                    {dept.attendance.toFixed(1)}%
                  </span>
                </div>

                <Progress value={dept.attendance} className="h-2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}