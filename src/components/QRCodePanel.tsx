import { useState, useEffect } from "react";
import { QrCode, RefreshCw, Copy, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function QRCodePanel() {
  const [qrId, setQrId] = useState("ATT-2026-0212-CS3A-001");
  const [timeLeft, setTimeLeft] = useState(120);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          // Auto-refresh QR
          setQrId(`ATT-2026-0212-CS3A-${String(Math.floor(Math.random() * 999)).padStart(3, "0")}`);
          return 120;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const regenerate = () => {
    setQrId(`ATT-2026-0212-CS3A-${String(Math.floor(Math.random() * 999)).padStart(3, "0")}`);
    setTimeLeft(120);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(qrId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex flex-col items-center gap-6">
      {/* QR Code placeholder */}
      <div className="relative flex h-64 w-64 items-center justify-center rounded-2xl border-2 border-border bg-card stat-shadow">
        {/* Simulated QR pattern */}
        <div className="grid grid-cols-8 gap-1 p-6">
          {Array.from({ length: 64 }).map((_, i) => (
            <div
              key={i}
              className={`h-4 w-4 rounded-sm ${
                Math.random() > 0.4 ? "bg-foreground" : "bg-transparent"
              }`}
            />
          ))}
        </div>
        {/* Center icon */}
        <div className="absolute flex h-14 w-14 items-center justify-center rounded-xl bg-primary">
          <QrCode size={28} className="text-primary-foreground" />
        </div>
      </div>

      {/* Timer */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground">Expires in</p>
        <p className="text-2xl font-bold tabular-nums text-foreground">
          {minutes}:{String(seconds).padStart(2, "0")}
        </p>
      </div>

      {/* Session ID */}
      <div className="flex items-center gap-2 rounded-lg bg-muted px-4 py-2">
        <code className="text-sm font-mono text-foreground">{qrId}</code>
        <button onClick={copyCode} className="text-muted-foreground hover:text-foreground">
          {copied ? <CheckCircle2 size={16} className="text-success" /> : <Copy size={16} />}
        </button>
      </div>

      <div className="flex gap-3">
        <Button onClick={regenerate} variant="outline" className="gap-2">
          <RefreshCw size={16} />
          Regenerate
        </Button>
      </div>
    </div>
  );
}
