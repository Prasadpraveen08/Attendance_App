import StatsCard from "@/components/StatsCard";
import {
  TrendingUp,
  Users,
  ScanFace,
  QrCode,
} from "lucide-react";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { useQuery } from "@tanstack/react-query";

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

export default function Analytics() {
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
    return <div className="p-6">Loading analytics...</div>;
  }

  // ===============================
  // 📊 Attendance Method Breakdown
  // ===============================

  const methodCounts = attendanceRecords.reduce(
    (acc: any, record: any) => {
      acc[record.method] = (acc[record.method] || 0) + 1;
      return acc;
    },
    {}
  );

  const methodData = [
    { name: "Face", value: methodCounts.face || 0 },
    { name: "QR", value: methodCounts.qr || 0 },
    { name: "Manual", value: methodCounts.manual || 0 },
  ];

  const COLORS = ["#14b8a6", "#2563eb", "#f59e0b"];

  // ===============================
  // 📊 Department Comparison
  // ===============================

  const departmentMap: Record<
    string,
    { total: number; present: number }
  > = {};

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

  // ===============================
  // 📈 Monthly Trend
  // ===============================

  const monthlyMap: Record<
    string,
    { total: number; present: number }
  > = {};

  attendanceRecords.forEach((record: any) => {
    const date = new Date(record.date);
    const month = date.toLocaleString("default", {
      month: "short",
    });

    if (!monthlyMap[month]) {
      monthlyMap[month] = { total: 0, present: 0 };
    }

    monthlyMap[month].total += 1;

    if (record.status === "present") {
      monthlyMap[month].present += 1;
    }
  });

  const monthlyTrend = Object.keys(monthlyMap).map((month) => ({
    month,
    attendance:
      monthlyMap[month].total > 0
        ? (monthlyMap[month].present /
            monthlyMap[month].total) *
          100
        : 0,
  }));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          Analytics
        </h2>
        <p className="text-sm text-muted-foreground">
          Attendance performance insights
        </p>
      </div>

      {/* Top Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard
          title="Total Students"
          value={students.length.toString()}
          icon={<Users size={22} />}
        />

        <StatsCard
          title="Departments"
          value={departmentStats.length.toString()}
          icon={<TrendingUp size={22} />}
          variant="primary"
        />

        <StatsCard
          title="Face Recognition Used"
          value={(methodCounts.face || 0).toString()}
          icon={<ScanFace size={22} />}
          variant="accent"
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Monthly Line Chart */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 text-sm font-semibold text-foreground">
            Monthly Attendance Trend
          </h3>

          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="attendance"
                stroke="#14b8a6"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Department Comparison */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 text-sm font-semibold text-foreground">
            Department Comparison
          </h3>

          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={departmentStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="attendance" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Method Pie Chart */}
        <div className="rounded-xl border border-border bg-card p-6 lg:col-span-2">
          <h3 className="mb-4 text-sm font-semibold text-foreground">
            Attendance Method Breakdown
          </h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={methodData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {methodData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}