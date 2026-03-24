import API from "./api";

// ==========================================
// FETCH STUDENTS
// ==========================================
export const fetchStudents = async () => {
  try {
    const res = await API.get("/students");
    return res.data;
  } catch (error: any) {
    console.error("Fetch students error:", error);
    throw new Error(
      error?.response?.data?.message || "Failed to fetch students"
    );
  }
};

// ==========================================
// ADD STUDENT
// ==========================================
export const addStudent = async (data: any) => {
  try {
    const res = await API.post("/students", data);
    return res.data;
  } catch (error: any) {
    console.error("Add student error:", error);
    throw new Error(
      error?.response?.data?.message || "Failed to add student"
    );
  }
};

// ==========================================
// DELETE STUDENT
// ==========================================
export const deleteStudent = async (id: number) => {
  try {
    const res = await API.delete(`/students/${id}`);
    return res.data;
  } catch (error: any) {
    console.error("Delete student error:", error);
    throw new Error(
      error?.response?.data?.message || "Failed to delete student"
    );
  }
};