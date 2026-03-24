import API from "../api";

// ======================================================
// 📦 TYPES
// ======================================================

export interface Attendance {
  id: number;
  student_id: number;
  date: string;
  time?: string;
  status: "Present" | "Absent";
}

export interface AttendanceResponse {
  success: boolean;
  message: string;
  data?: any;
}

// ======================================================
// 🛠 ERROR HANDLER
// ======================================================

const handleError = (error: any, fallbackMessage: string) => {
  console.error(fallbackMessage, error);

  throw new Error(
    error?.response?.data?.message || fallbackMessage
  );
};

// ======================================================
// 📋 FETCH ATTENDANCE
// GET → /api/attendance
// ======================================================

export const fetchAttendance = async (): Promise<Attendance[]> => {
  try {
    const res = await API.get("/attendance");
    return res.data.data || res.data;
  } catch (error: any) {
    handleError(error, "Failed to fetch attendance");
    return [];
  }
};

// ======================================================
// ➕ ADD MANUAL ATTENDANCE
// POST → /api/attendance
// ======================================================

export const addAttendance = async (
  data: Partial<Attendance>
): Promise<AttendanceResponse> => {
  try {
    const res = await API.post("/attendance", data);
    return res.data;
  } catch (error: any) {
    handleError(error, "Failed to add attendance");
  }
};

// ======================================================
// 🤖 FACE RECOGNITION ATTENDANCE
// POST → /api/attendance/face-mark
// ======================================================

export const markFaceAttendance = async (
  imageFile: File
): Promise<AttendanceResponse> => {
  try {
    const formData = new FormData();
    formData.append("image", imageFile);

    const res = await API.post("/attendance/face-mark", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return res.data;
  } catch (error: any) {
    handleError(error, "Face recognition failed");
  }
};

// ======================================================
// ❌ DELETE ATTENDANCE
// DELETE → /api/attendance/:id
// ======================================================

export const deleteAttendance = async (
  id: number
): Promise<AttendanceResponse> => {
  try {
    const res = await API.delete(`/attendance/${id}`);
    return res.data;
  } catch (error: any) {
    handleError(error, "Failed to delete attendance");
  }
};