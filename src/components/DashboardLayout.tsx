import { ReactNode, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  QrCode,
  Camera,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  GraduationCap,
  Bell,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface NavItem {
  label: string;
  icon: ReactNode;
  path: string;
}

const roleNavItems: Record<string, NavItem[]> = {
  admin: [
    { label: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/admin" },
    { label: "Students", icon: <Users size={20} />, path: "/admin/students" },
    { label: "Alumni", icon: <GraduationCap size={20} />, path: "/admin/alumni" },
    { label: "Faculty", icon: <UserCheck size={20} />, path: "/admin/faculty" },
    { label: "Reports", icon: <BarChart3 size={20} />, path: "/admin/reports" },
    { label: "Settings", icon: <Settings size={20} />, path: "/admin/settings" },
  ],

  principal: [
    { label: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/principal" },
    { label: "Departments", icon: <GraduationCap size={20} />, path: "/principal/departments" },
    { label: "Analytics", icon: <BarChart3 size={20} />, path: "/principal/analytics" },
    { label: "Faculty", icon: <UserCheck size={20} />, path: "/principal/faculty" },
  ],

  faculty: [
    { label: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/faculty" },
    { label: "Mark Attendance", icon: <Camera size={20} />, path: "/faculty/attendance" },
    { label: "QR Attendance", icon: <QrCode size={20} />, path: "/faculty/qr" },
    { label: "My Classes", icon: <Users size={20} />, path: "/faculty/classes" },
    { label: "Reports", icon: <BarChart3 size={20} />, path: "/faculty/reports" },
  ],
};

const roleTitles: Record<string, string> = {
  admin: "Admin",
  principal: "Principal",
  faculty: "Faculty",
};

interface Props {
  children: ReactNode;
  role: "admin" | "principal" | "faculty";
}

export default function DashboardLayout({ children, role }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const navItems = roleNavItems[role];

  // ================= LOGOUT =================
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ================= SIDEBAR ================= */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-sidebar text-sidebar-foreground transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary">
            <GraduationCap
              size={20}
              className="text-sidebar-primary-foreground"
            />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight">AttendSync</h1>
            <p className="text-[10px] uppercase tracking-widest text-sidebar-muted">
              {roleTitles[role]} Panel
            </p>
          </div>

          {/* Close mobile */}
          <button className="ml-auto lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-sidebar-accent text-sidebar-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="border-t border-sidebar-border p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
          >
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* ================= MAIN ================= */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-16 items-center gap-4 border-b border-border bg-card px-4 lg:px-8">
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu size={24} />
          </button>

          <div className="flex-1" />

          {/* Notification */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell size={20} />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
          </Button>

          {/* Avatar */}
          <Avatar className="h-9 w-9 border-2 border-border">
            <AvatarFallback className="bg-primary text-xs text-primary-foreground">
              {roleTitles[role][0]}
            </AvatarFallback>
          </Avatar>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
