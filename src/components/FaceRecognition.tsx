import { useRef, useState } from "react";
import Webcam from "react-webcam";
import { Camera, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import API from "@/api";

type ResultType =
  | {
      name: string;
      matched: true;
      message?: string;
    }
  | {
      name: "";
      matched: false;
      message?: string;
    }
  | null;

export default function FaceRecognition() {
  const webcamRef = useRef<Webcam>(null);
  const { toast } = useToast();

  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ResultType>(null);

  const videoConstraints = {
    width: 480,
    height: 360,
    facingMode: "user",
  };

  // ======================================================
  // START SCAN
  // ======================================================
  const startScan = async () => {
    if (!webcamRef.current || scanning) return;

    setScanning(true);
    setResult(null);

    try {
      // Small delay for camera stabilization
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const imageSrc = webcamRef.current.getScreenshot();

      if (!imageSrc) {
        throw new Error("Failed to capture image from camera");
      }

      // Convert base64 → blob
      const blob = await (await fetch(imageSrc)).blob();

      const formData = new FormData();
      formData.append("image", blob, "capture.jpg");

      const res = await API.post("/attendance/face-mark", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const data = res.data;

      if (data.success) {
        const studentName =
          data?.data?.name || data?.name || "Student";

        setResult({
          name: studentName,
          matched: true,
          message: data.message,
        });

        toast({
          title: "Attendance Marked ✅",
          description: studentName,
        });

        // Auto reset after 3 seconds
        setTimeout(() => setResult(null), 3000);
      }
    } catch (error: any) {
      console.error("Face verification error:", error);

      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Face not recognized";

      setResult({
        name: "",
        matched: false,
        message,
      });

      toast({
        title: "Scan Failed ❌",
        description: message,
        variant: "destructive",
      });

      // Auto reset after 3 seconds
      setTimeout(() => setResult(null), 3000);
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* ======================================================
          CAMERA VIEW
      ====================================================== */}
      <div className="relative flex h-80 w-full max-w-md items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-border bg-muted/50">

        {/* Webcam */}
        {!result && (
          <Webcam
            ref={webcamRef}
            audio={false}
            screenshotFormat="image/jpeg"
            videoConstraints={videoConstraints}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Scanning Overlay */}
        {scanning && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40">
            <Loader2 className="animate-spin text-white" size={40} />
            <p className="mt-3 text-white text-sm">
              Scanning face...
            </p>
          </div>
        )}

        {/* Result View */}
        {result && (
          <div className="z-10 flex flex-col items-center gap-4">
            {result.matched ? (
              <>
                <CheckCircle2 size={64} className="text-green-600" />
                <p className="text-lg font-bold">{result.name}</p>
                <p className="text-green-600">
                  {result.message || "Attendance marked successfully"}
                </p>
              </>
            ) : (
              <>
                <XCircle size={64} className="text-red-600" />
                <p className="text-red-600 font-medium text-center">
                  {result.message || "Face not recognized"}
                </p>
              </>
            )}
          </div>
        )}
      </div>

      {/* ======================================================
          BUTTONS
      ====================================================== */}
      <div className="flex gap-3">
        <Button
          onClick={startScan}
          disabled={scanning}
          className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Camera size={18} />
          {scanning ? "Scanning..." : "Start Scan"}
        </Button>

        {result && (
          <Button variant="outline" onClick={() => setResult(null)}>
            Reset
          </Button>
        )}
      </div>
    </div>
  );
}