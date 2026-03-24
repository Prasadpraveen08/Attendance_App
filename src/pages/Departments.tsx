import StatsCard from "@/components/StatsCard";
import { GraduationCap, Users, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";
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

// 🔹 Fetch Faculty (assuming /api/users returns faculty)
const fetchFaculty = async () => {
  const res = await fetch(`${API_BASE}/users`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to fetch faculty");
  return res.json();
};

export default function Departments() {
  const { data: students = [], isLoading: loadingStudents } = useQuery({
    queryKey: ["students"],
    queryFn: fetchStudents,
  });

  const { data: attendance = [], isLoading: loadingAttendance } = useQuery({
    queryKey: ["attendance"],
    queryFn: fetchAttendance,
  });

  const { data: faculty = [], isLoading: loadingFaculty } = useQuery({
    queryKey: ["faculty"],
    queryFn: fetchFaculty,
  });

  if (loadingStudents || loadingAttendance || loadingFaculty) {
    return <div className="p-6">Loading departments...</div>;
  }

  // ===============================
  // 📊 Build Department Map
  // ===============================

  const departmentMap: Record<
    string,
    { students: number; faculty: number; total: number; present: number }
  > = {};

  // Count Students
  students.forEach((student: any) => {
    const dept = student.department;
    if (!departmentMap[dept]) {
      departmentMap[dept] = {
        students: 0,
        faculty: 0,
        total: 0,
        present: 0,
      };
    }
    departmentMap[dept].students += 1;
  });

  // Count Faculty
  faculty.forEach((user: any) => {
    if (user.role === "faculty") {
      const dept = user.department;
      if (!departmentMap[dept]) {
        departmentMap[dept] = {
          students: 0,
          faculty: 0,
          total: 0,
          present: 0,
        };
      }
      departmentMap[dept].faculty += 1;
    }
  });

  // Calculate Attendance
  attendance.forEach((record: any) => {
    const dept = record.department;
    if (!departmentMap[dept]) return;

    departmentMap[dept].total += 1;
    if (record.status === "present") {
      departmentMap[dept].present += 1;
    }
  });

  const departments = Object.keys(departmentMap).map((dept) => {
    const data = departmentMap[dept];
    const attendancePercent =
      data.total > 0 ? (data.present / data.total) * 100 : 0;

    return {
      name: dept,
      students: data.students,
      faculty: data.faculty,
      attendance: attendancePercent,
    };
  });

  const totalDepartments = departments.length;
  const totalStudents = students.length;

  const overallDeptAttendance =
    departments.length > 0
      ? departments.reduce((acc, d) => acc + d.attendance, 0) /
        departments.length
      : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          Departments
        </h2>
        <p className="text-sm text-muted-foreground">
          Department performance overview
        </p>
      </div>

      {/* Top Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard
          title="Total Departments"
          value={totalDepartments.toString()}
          icon={<GraduationCap size={22} />}
          variant="primary"
        />

        <StatsCard
          title="Total Students"
          value={totalStudents.toString()}
          icon={<Users size={22} />}
        />

        <StatsCard
          title="Avg Attendance"
          value={`${overallDeptAttendance.toFixed(1)}%`}
          icon={<TrendingUp size={22} />}
          variant="accent"
        />
      </div>

      {/* Department Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {departments.map((dept) => (
          <div
            key={dept.name}
            className="rounded-xl border border-border bg-card p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">
                {dept.name}
              </h3>
              <span className="text-sm text-muted-foreground">
                {dept.attendance.toFixed(1)}% Avg
              </span>
            </div>

            <div className="flex gap-6 mb-4 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users size={16} />
                {dept.students} Students
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <GraduationCap size={16} />
                {dept.faculty} Faculty
              </div>
            </div>

            <Progress value={dept.attendance} className="h-2" />

            <button className="mt-4 text-sm font-medium text-primary hover:underline">
              View Details →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}