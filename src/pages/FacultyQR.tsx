import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import QRCodePanel from "@/components/QRCodePanel";

export default function FacultyQR() {
  const navigate = useNavigate();

  // 🔐 Protect Route
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "faculty") {
      navigate("/");
    }
  }, [navigate]);

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          QR Code Attendance
        </h2>
        <p className="text-sm text-muted-foreground">
          Display or share this QR code for students to scan and mark attendance
        </p>
      </div>

      {/* QR Card */}
      <div className="mx-auto max-w-lg rounded-xl border border-border bg-card p-8">
        <QRCodePanel />
      </div>

    </div>
  );
}