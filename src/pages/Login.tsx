import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Shield, BookOpen, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner"; // ✅ Added
import API from "../api";

const roles = [
  { id: "admin", label: "Admin", icon: <Shield size={24} /> },
  { id: "principal", label: "Principal", icon: <GraduationCap size={24} /> },
  { id: "faculty", label: "Faculty", icon: <BookOpen size={24} /> },
] as const;

export default function Login() {
  const [selectedRole, setSelectedRole] = useState<string>("admin");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // ================= SEND OTP =================
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter email"); // ✅ replaced
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/send-otp", {
        email: email.trim(),
        role: selectedRole,
      });

      toast.success(res.data.message); // ✅ replaced
      setOtpSent(true);
    } catch (err: any) {
      console.error("Send OTP Error:", err);
      toast.error(err.response?.data?.message || "Failed to send OTP"); // ✅ replaced
    } finally {
      setLoading(false);
    }
  };

  // ================= VERIFY OTP =================
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!otp) {
      toast.error("Please enter OTP"); // ✅ replaced
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/verify-otp", {
        email: email.trim(),
        otp: otp.trim(),
        role: selectedRole,
      });

      const { token, role, user } = res.data;

      // Save login data
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("name", user.name || "");
      localStorage.setItem("department", user.department || "");

      toast.success("Login successful!"); // ✅ replaced
      navigate(`/${role}`);
    } catch (err: any) {
      console.error("Verify OTP Error:", err);
      toast.error(err.response?.data?.message || "Invalid OTP"); // ✅ replaced
    } finally {
      setLoading(false);
    }
  };

  // ================= RESET =================
  const handleReset = () => {
    setOtpSent(false);
    setOtp("");
  };

  return (
    <div className="flex min-h-screen">
      {/* LEFT SIDE */}
      <div
        className="hidden w-1/2 lg:flex flex-col items-center justify-center p-12 text-white"
        style={{
          backgroundImage: "url('/bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-md text-center backdrop-blur-sm bg-black/40 p-6 rounded-xl">
          <img
            src="/logo.png"
            alt="College Logo"
            className="mx-auto mb-6 h-24 w-24 rounded-full object-cover border"
          />
          <h1 className="text-4xl font-bold tracking-tight">PGP CET</h1>
          <p className="mt-3 text-lg opacity-90">
            Automated Student Attendance Monitoring System
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-1 flex-col items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-bold text-foreground">
            Welcome PGP CET Attendance Portal
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Select your role and sign in to continue
          </p>

          {/* ROLE SELECTOR */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            {roles.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRole(r.id)}
                disabled={otpSent}
                className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition ${
                  selectedRole === r.id
                    ? "border-secondary bg-secondary/10 text-secondary"
                    : "border-border text-muted-foreground"
                } ${otpSent ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {r.icon}
                <span className="text-xs font-semibold">{r.label}</span>
              </button>
            ))}
          </div>

          {/* SEND OTP FORM */}
          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="mt-6 space-y-4">
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5"
                  required
                />
              </div>

              <Button type="submit" className="w-full gap-2" disabled={loading}>
                {loading ? "Sending OTP..." : "Send OTP"}
                {!loading && <ArrowRight size={16} />}
              </Button>
            </form>
          ) : (
            /* VERIFY OTP FORM */
            <form onSubmit={handleVerifyOtp} className="mt-6 space-y-4">
              <div>
                <Label>Email</Label>
                <Input type="email" value={email} disabled className="mt-1.5" />
              </div>

              <div>
                <Label>Enter OTP</Label>
                <Input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="mt-1.5"
                  placeholder="Enter 6-digit OTP"
                  maxLength={6}
                  required
                />
              </div>

              <Button type="submit" className="w-full gap-2" disabled={loading}>
                {loading
                  ? "Verifying..."
                  : `Verify & Login as ${
                      roles.find((r) => r.id === selectedRole)?.label
                    }`}
                {!loading && <ArrowRight size={16} />}
              </Button>

              <p
                className="text-sm text-center text-blue-600 cursor-pointer mt-2"
                onClick={handleReset}
              >
                Change Email / Role
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}