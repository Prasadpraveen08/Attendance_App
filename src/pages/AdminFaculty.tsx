import { useEffect, useState } from "react";
import API from "../api";

interface Faculty {
  id: number;
  name: string;
  department: string;
  email: string;
}

export default function AdminFaculty() {
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [selectedDept, setSelectedDept] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ======================================================
  // FETCH FACULTY
  // ======================================================
  const fetchFaculty = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await API.get("/users/faculty");

      // Handle both array and wrapped response
      const data = Array.isArray(res.data)
        ? res.data
        : res.data?.data || [];

      setFaculty(data);
    } catch (err: any) {
      console.error("Fetch faculty error:", err);
      setError("Failed to load faculty");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaculty();
  }, []);

  // ======================================================
  // ADD FACULTY
  // ======================================================
  const handleAdd = async () => {
    if (!name || !department || !email || !password) {
      setError("All fields are required");
      return;
    }

    try {
      setError("");

      await API.post("/users/faculty", {
        name,
        department,
        email,
        password,
      });

      // Reset form
      setShowForm(false);
      setName("");
      setDepartment("");
      setEmail("");
      setPassword("");

      fetchFaculty();
    } catch (err: any) {
      console.error("Add faculty error:", err);
      setError(
        err?.response?.data?.message || "Failed to add faculty"
      );
    }
  };

  // ======================================================
  // DELETE FACULTY
  // ======================================================
  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this faculty?")) return;

    try {
      await API.delete(`/users/faculty/${id}`);
      fetchFaculty();
    } catch (err: any) {
      console.error("Delete faculty error:", err);
      setError("Failed to delete faculty");
    }
  };

  // ======================================================
  // GROUP BY DEPARTMENT
  // ======================================================
  const departments = faculty.reduce<Record<string, Faculty[]>>(
    (acc, f) => {
      const dept = f.department || "Unknown";
      if (!acc[dept]) acc[dept] = [];
      acc[dept].push(f);
      return acc;
    },
    {}
  );

  // ======================================================
  // UI
  // ======================================================
  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Faculty Management</h2>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
        >
          {showForm ? "Close" : "+ Add Faculty"}
        </button>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="bg-red-100 text-red-600 p-3 rounded">
          {error}
        </div>
      )}

      {/* ADD FORM */}
      {showForm && (
        <div className="bg-slate-100 p-5 rounded-lg max-w-md space-y-3 shadow">
          <input
            placeholder="Faculty Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 border rounded"
          />

          <input
            placeholder="Department (CSE/ECE)"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full p-2 border rounded"
          />

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded"
          />

          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border rounded"
          />

          <button
            onClick={handleAdd}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded transition"
          >
            Save Faculty
          </button>
        </div>
      )}

      {/* LOADING */}
      {loading && <p>Loading faculty...</p>}

      {/* EMPTY STATE */}
      {!loading && faculty.length === 0 && (
        <p className="text-gray-500">No faculty found.</p>
      )}

      {/* DEPARTMENT GROUPS */}
      {!loading &&
        Object.keys(departments).map((dept) => (
          <div key={dept} className="space-y-2">

            {/* Department Header */}
            <div
              onClick={() =>
                setSelectedDept(selectedDept === dept ? null : dept)
              }
              className="bg-slate-200 hover:bg-slate-300 p-3 rounded cursor-pointer font-semibold transition"
            >
              📁 {dept} ({departments[dept].length})
            </div>

            {/* Faculty List */}
            {selectedDept === dept && (
              <div className="ml-6 mt-2 space-y-2">
                {departments[dept].map((f) => (
                  <div
                    key={f.id}
                    className="flex justify-between items-center border-b pb-2"
                  >
                    <div>
                      <p className="font-medium">👨‍🏫 {f.name}</p>
                      <p className="text-sm text-gray-500">{f.email}</p>
                    </div>

                    <button
                      onClick={() => handleDelete(f.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
    </div>
  );
}