import Students from "./pages/Students";
import Alumni from "./pages/Alumni";
import Analytics from "./pages/Analytics";
import Faculty from "./pages/Faculty";
import AdminFaculty from "./pages/AdminFaculty";
import Settings from "./pages/Settings";

import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import PrincipalDashboard from "./pages/PrincipalDashboard";
import Departments from "./pages/Departments";
import FacultyDashboard from "./pages/FacultyDashboard";
import FacultyAttendance from "./pages/FacultyAttendance";
import FacultyQR from "./pages/FacultyQR";
import NotFound from "./pages/NotFound";

import DashboardLayout from "./components/DashboardLayout";

// ======================================================
// 📦 QUERY CLIENT
// ======================================================
const queryClient = new QueryClient();

// ======================================================
// 🔐 AUTH HELPER
// ======================================================
const getAuth = () => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role") as
    | "admin"
    | "principal"
    | "faculty"
    | null;

  return { token, role };
};

// ======================================================
// 🔐 PROTECTED ROUTE
// ======================================================
interface ProtectedRouteProps {
  children: React.ReactElement;
  role: "admin" | "principal" | "faculty";
}

const ProtectedRoute = ({ children, role }: ProtectedRouteProps) => {
  const { token, role: userRole } = getAuth();

  if (!token || !userRole) {
    return <Navigate to="/" replace />;
  }

  if (userRole !== role) {
    return <Navigate to={`/${userRole}`} replace />;
  }

  return children;
};

// ======================================================
// 🚫 LOGIN GUARD
// ======================================================
const LoginGuard = () => {
  const { token, role } = getAuth();

  if (token && role) {
    return <Navigate to={`/${role}`} replace />;
  }

  return <Login />;
};

// ======================================================
// 🏗 ROLE LAYOUTS
// ======================================================
const AdminLayout = () => (
  <DashboardLayout role="admin">
    <Outlet />
  </DashboardLayout>
);

const PrincipalLayout = () => (
  <DashboardLayout role="principal">
    <Outlet />
  </DashboardLayout>
);

const FacultyLayout = () => (
  <DashboardLayout role="faculty">
    <Outlet />
  </DashboardLayout>
);

// ======================================================
// 🚀 MAIN APP
// ======================================================
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {/* ✅ Use only ONE toaster */}
        <Sonner />

        <BrowserRouter>
          <Routes>
            {/* ================= LOGIN ================= */}
            <Route path="/" element={<LoginGuard />} />

            {/* ================= ADMIN ================= */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute role="admin">
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="students" element={<Students />} />
              <Route path="alumni" element={<Alumni />} />
              <Route path="faculty" element={<AdminFaculty />} />
              <Route path="reports" element={<Analytics />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            {/* ================= PRINCIPAL ================= */}
            <Route
              path="/principal"
              element={
                <ProtectedRoute role="principal">
                  <PrincipalLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<PrincipalDashboard />} />
              <Route path="departments" element={<Departments />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="faculty" element={<Faculty />} />
            </Route>

            {/* ================= FACULTY ================= */}
            <Route
              path="/faculty"
              element={
                <ProtectedRoute role="faculty">
                  <FacultyLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<FacultyDashboard />} />
              <Route path="attendance" element={<FacultyAttendance />} />
              <Route path="qr" element={<FacultyQR />} />
            </Route>

            {/* ================= 404 ================= */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}