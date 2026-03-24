import { useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FaceRecognition from "@/components/FaceRecognition";

export default function FacultyAttendance() {
  const navigate = useNavigate();

  // ================= AUTH CHECK =================
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "faculty") {
      navigate("/");
    }
  }, [navigate]);

  // ================= SAFE LOCAL STORAGE =================
  const facultyName =
    localStorage.getItem("name") || "Faculty";

  const department =
    localStorage.getItem("department") || "Department";

  // ================= TODAY DATE =================
  const today = useMemo(() => {
    return new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }, []);

  return (
    <div className="space-y-8">

      {/* ================= HEADER ================= */}
      <div className="flex flex-col gap-3">
        <h2 className="text-2xl font-bold text-foreground">
          Face Recognition Attendance
        </h2>

        <p className="text-sm text-muted-foreground">
          Use the camera to scan and mark attendance automatically
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-6 rounded-lg bg-muted/40 px-4 py-2 text-sm text-muted-foreground">
          <span>📅 {today}</span>
          <span>🏫 {department}</span>
          <span>👤 {facultyName}</span>
        </div>
      </div>

      {/* ================= CAMERA CARD ================= */}
      <div className="mx-auto w-full max-w-2xl rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:shadow-md">
        <FaceRecognition />
      </div>

    </div>
  );
}