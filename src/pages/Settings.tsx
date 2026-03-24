import { useState } from "react";
import { Save } from "lucide-react";

export default function Settings() {
  const [settings, setSettings] = useState({
    collegeName: "Your College Name",
    academicYear: "2025-2026",
    attendanceThreshold: 75,
    lockDuration: 24,
    faceEnabled: true,
    qrEnabled: true,
    manualEnabled: true,
  });

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = () => {
    alert("Settings Saved Successfully ✅");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          System Settings
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage important system configurations
        </p>
      </div>

      {/* Card */}
      <div className="rounded-xl border bg-card p-6 space-y-6">

        {/* College Details */}
        <div>
          <h3 className="text-sm font-semibold mb-4">
            College Information
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm">College Name</label>
              <input
                type="text"
                name="collegeName"
                value={settings.collegeName}
                onChange={handleChange}
                className="w-full mt-1 border rounded-lg px-3 py-2 bg-background"
              />
            </div>

            <div>
              <label className="text-sm">Academic Year</label>
              <input
                type="text"
                name="academicYear"
                value={settings.academicYear}
                onChange={handleChange}
                className="w-full mt-1 border rounded-lg px-3 py-2 bg-background"
              />
            </div>
          </div>
        </div>

        {/* Attendance Rules */}
        <div>
          <h3 className="text-sm font-semibold mb-4">
            Attendance Configuration
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm">
                Minimum Attendance Percentage (%)
              </label>
              <input
                type="number"
                name="attendanceThreshold"
                value={settings.attendanceThreshold}
                onChange={handleChange}
                className="w-full mt-1 border rounded-lg px-3 py-2 bg-background"
              />
            </div>

            <div>
              <label className="text-sm">
                Lock Attendance After (Hours)
              </label>
              <input
                type="number"
                name="lockDuration"
                value={settings.lockDuration}
                onChange={handleChange}
                className="w-full mt-1 border rounded-lg px-3 py-2 bg-background"
              />
            </div>
          </div>
        </div>

        {/* Method Toggles */}
        <div>
          <h3 className="text-sm font-semibold mb-4">
            Attendance Methods
          </h3>

          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="faceEnabled"
                checked={settings.faceEnabled}
                onChange={handleChange}
              />
              Enable Face Recognition
            </label>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="qrEnabled"
                checked={settings.qrEnabled}
                onChange={handleChange}
              />
              Enable QR Verification
            </label>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="manualEnabled"
                checked={settings.manualEnabled}
                onChange={handleChange}
              />
              Enable Manual Entry
            </label>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            <Save size={18} />
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
