import { Users, AlertTriangle, Download } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import StatsCard from "@/components/StatsCard";
import {
  departmentStats,
  weeklyAttendance,
  attendanceRecords,
} from "@/lib/mock-data";

const COLORS = [
  "hsl(174,62%,47%)",
  "hsl(220,70%,28%)",
  "hsl(38,92%,50%)",
  "hsl(152,60%,42%)",
];

function Reports() {
  // Example: low attendance filter
  const lowAttendance = attendanceRecords.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Reports & Analytics</h2>
          <p className="text-sm text-muted-foreground">
            Monitor attendance performance
          </p>
        </div>

        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg">
          <Download size={16} />
          Export Excel
        </button>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard
          title="Total Records"
          value="780"
          icon={<Users size={20} />}
        />

        <StatsCard
          title="Departments"
          value="4"
          variant="primary"
        />

        <StatsCard
          title="Low Attendance"
          value="12"
          icon={<AlertTriangle size={20} />}
          variant="accent"
        />
      </div>

      {/* ================= CHARTS ================= */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Weekly */}
        <div className="rounded-xl border bg-card p-6">
          <h3 className="mb-4 text-sm font-semibold">
            Weekly Attendance
          </h3>

          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={weeklyAttendance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="present" fill="hsl(174,62%,47%)" />
              <Bar dataKey="absent" fill="hsl(0,72%,51%)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Department */}
        <div className="rounded-xl border bg-card p-6">
          <h3 className="mb-4 text-sm font-semibold">
            Department Distribution
          </h3>

          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={departmentStats}
                dataKey="students"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
                labelLine={false}
                fontSize={11}
              >
                {departmentStats.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ================= LOW ATTENDANCE ================= */}
      <div className="rounded-xl border bg-card p-6">
        <h3 className="mb-4 text-sm font-semibold">
          Students Below 75%
        </h3>

        {lowAttendance.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No students found.
          </p>
        ) : (
          <div className="space-y-2">
            {lowAttendance.map((s, i) => (
              <div
                key={i}
                className="flex justify-between border-b pb-2 text-sm"
              >
                <span>{s.name}</span>
                <span className="text-red-600 font-semibold">
                  {s.percentage || "72%"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Reports;
