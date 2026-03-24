export interface Student {
  id: string;
  name: string;
  rollNo: string;
  department: string;
  year: number;
  section: string;
  email: string;
  avatar: string;
  attendancePercent: number;
}

export interface Faculty {
  id: string;
  name: string;
  department: string;
  subject: string;
  email: string;
}

export interface AttendanceRecord {
  id: string;
  studentName: string;
  rollNo: string;
  date: string;
  status: "present" | "absent" | "late";
  method: "face" | "qr" | "manual";
  time: string;
}

export const students: Student[] = [
  { id: "1", name: "Aarav Sharma", rollNo: "CS2024001", department: "Computer Science", year: 3, section: "A", email: "aarav@college.edu", avatar: "AS", attendancePercent: 92 },
  { id: "2", name: "Priya Patel", rollNo: "CS2024002", department: "Computer Science", year: 3, section: "A", email: "priya@college.edu", avatar: "PP", attendancePercent: 88 },
  { id: "3", name: "Rahul Kumar", rollNo: "CS2024003", department: "Computer Science", year: 3, section: "A", email: "rahul@college.edu", avatar: "RK", attendancePercent: 76 },
  { id: "4", name: "Sneha Reddy", rollNo: "EC2024001", department: "Electronics", year: 2, section: "B", email: "sneha@college.edu", avatar: "SR", attendancePercent: 95 },
  { id: "5", name: "Vikram Singh", rollNo: "ME2024001", department: "Mechanical", year: 4, section: "A", email: "vikram@college.edu", avatar: "VS", attendancePercent: 82 },
  { id: "6", name: "Ananya Gupta", rollNo: "CS2024004", department: "Computer Science", year: 3, section: "B", email: "ananya@college.edu", avatar: "AG", attendancePercent: 91 },
  { id: "7", name: "Karthik Iyer", rollNo: "EC2024002", department: "Electronics", year: 2, section: "A", email: "karthik@college.edu", avatar: "KI", attendancePercent: 69 },
  { id: "8", name: "Meera Nair", rollNo: "ME2024002", department: "Mechanical", year: 4, section: "B", email: "meera@college.edu", avatar: "MN", attendancePercent: 87 },
];

export const facultyList: Faculty[] = [
  { id: "1", name: "Dr. Rajesh Kumar", department: "Computer Science", subject: "Data Structures", email: "rajesh@college.edu" },
  { id: "2", name: "Prof. Sunita Verma", department: "Computer Science", subject: "Machine Learning", email: "sunita@college.edu" },
  { id: "3", name: "Dr. Anil Mehta", department: "Electronics", subject: "Digital Circuits", email: "anil@college.edu" },
  { id: "4", name: "Prof. Kavita Rao", department: "Mechanical", subject: "Thermodynamics", email: "kavita@college.edu" },
];

export const attendanceRecords: AttendanceRecord[] = [
  { id: "1", studentName: "Aarav Sharma", rollNo: "CS2024001", date: "2026-02-12", status: "present", method: "face", time: "09:02 AM" },
  { id: "2", studentName: "Priya Patel", rollNo: "CS2024002", date: "2026-02-12", status: "present", method: "qr", time: "09:00 AM" },
  { id: "3", studentName: "Rahul Kumar", rollNo: "CS2024003", date: "2026-02-12", status: "late", method: "face", time: "09:18 AM" },
  { id: "4", studentName: "Sneha Reddy", rollNo: "EC2024001", date: "2026-02-12", status: "present", method: "qr", time: "08:58 AM" },
  { id: "5", studentName: "Vikram Singh", rollNo: "ME2024001", date: "2026-02-12", status: "absent", method: "manual", time: "-" },
  { id: "6", studentName: "Ananya Gupta", rollNo: "CS2024004", date: "2026-02-12", status: "present", method: "face", time: "09:01 AM" },
  { id: "7", studentName: "Karthik Iyer", rollNo: "EC2024002", date: "2026-02-12", status: "absent", method: "manual", time: "-" },
  { id: "8", studentName: "Meera Nair", rollNo: "ME2024002", date: "2026-02-12", status: "present", method: "qr", time: "09:05 AM" },
];

export const departmentStats = [
  { name: "Computer Science", students: 240, attendance: 89 },
  { name: "Electronics", students: 180, attendance: 84 },
  { name: "Mechanical", students: 200, attendance: 81 },
  { name: "Civil", students: 160, attendance: 86 },
];

export const weeklyAttendance = [
  { day: "Mon", present: 85, absent: 15 },
  { day: "Tue", present: 88, absent: 12 },
  { day: "Wed", present: 82, absent: 18 },
  { day: "Thu", present: 90, absent: 10 },
  { day: "Fri", present: 78, absent: 22 },
];
