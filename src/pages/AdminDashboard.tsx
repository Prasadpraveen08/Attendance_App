import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import StatsCard from "@/components/StatsCard";
import { Users, UserCheck, GraduationCap, AlertTriangle } from "lucide-react";

import { fetchDashboardStats } from "../services/dashboardService";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // 🔐 Protect page
  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      navigate("/");
    }
  }, [navigate]);

  // 📊 Fetch dashboard stats from database
  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const data = await fetchDashboardStats();
        setStats(data);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Admin Dashboard
          </h2>
          <p className="text-sm text-muted-foreground">
            System overview and management
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/students")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Manage Students
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Students"
          value={loading ? "..." : stats?.totalStudents ?? 0}
          icon={<Users size={22} />}
        />

        <StatsCard
          title="Total Faculty"
          value={loading ? "..." : stats?.totalFaculty ?? 0}
          icon={<UserCheck size={22} />}
          variant="primary"
        />

        <StatsCard
          title="Today's Attendance"
          value={loading ? "..." : stats?.todayAttendance ?? "0%"}
          icon={<GraduationCap size={22} />}
          variant="accent"
        />

        <StatsCard
          title="Low Attendance"
          value={loading ? "..." : stats?.lowAttendance ?? 0}
          icon={<AlertTriangle size={22} />}
        />
      </div>
    </div>
  );
}