import StatsCard from "@/components/StatsCard";
import { Users, GraduationCap } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

const API_BASE = "http://localhost:5000/api";

// ✅ Correct API call
const fetchFaculty = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_BASE}/users/faculty`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch faculty");
  }

  const result = await res.json();

  // Backend returns: { success, count, data }
  return result.data;
};

export default function Faculty() {
  const [search, setSearch] = useState("");

  const {
    data: facultyList = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["faculty"],
    queryFn: fetchFaculty,
  });

  if (isLoading) {
    return <div className="p-6">Loading faculty...</div>;
  }

  if (isError) {
    return (
      <div className="p-6 text-red-500">
        Failed to load faculty. Please login again.
      </div>
    );
  }

  // 🔍 Search filter
  const filteredFaculty = facultyList.filter((faculty: any) =>
    faculty.name?.toLowerCase().includes(search.toLowerCase())
  );

  const totalFaculty = facultyList.length;

  // 📊 Unique departments
  const departmentSet = new Set(
    facultyList.map((f: any) => f.department)
  );

  const totalDepartments = departmentSet.size;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          Faculty Management
        </h2>
        <p className="text-sm text-muted-foreground">
          View and manage faculty members
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
        <StatsCard
          title="Total Faculty"
          value={totalFaculty.toString()}
          icon={<Users size={22} />}
        />

        <StatsCard
          title="Departments Covered"
          value={totalDepartments.toString()}
          icon={<GraduationCap size={22} />}
          variant="primary"
        />
      </div>

      {/* Search */}
      <div className="rounded-xl border border-border bg-card p-6">
        <input
          type="text"
          placeholder="Search faculty..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-md border border-border px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-6 text-sm font-semibold text-foreground">
          Faculty List
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border text-muted-foreground text-left">
              <tr>
                <th className="pb-3">Name</th>
                <th className="pb-3">Department</th>
                <th className="pb-3">Email</th>
              </tr>
            </thead>

            <tbody>
              {filteredFaculty.map((faculty: any) => (
                <tr
                  key={faculty.id}
                  className="border-b border-border last:border-none"
                >
                  <td className="py-3 font-medium text-foreground">
                    {faculty.name}
                  </td>
                  <td className="py-3">{faculty.department}</td>
                  <td className="py-3">{faculty.email}</td>
                </tr>
              ))}

              {filteredFaculty.length === 0 && (
                <tr>
                  <td
                    colSpan={3}
                    className="py-6 text-center text-muted-foreground"
                  >
                    No faculty found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}