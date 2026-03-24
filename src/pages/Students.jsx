import { useEffect, useState } from "react";
import API from "../api";

function Students() {
  const [students, setStudents] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [register_no, setRegisterNo] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [section, setSection] = useState("");
  const [photo, setPhoto] = useState(null); // ⭐ NEW

  const [openDept, setOpenDept] = useState({});
  const [openYear, setOpenYear] = useState({});
  const [openSection, setOpenSection] = useState({});

  // ================= FETCH =================
  const fetchStudents = () => {
    API.get("/students")
      .then((res) => setStudents(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // ================= ADD =================
  const handleAddStudent = async () => {
    if (!name || !register_no || !department || !year || !section) {
      alert("Fill all fields");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("register_no", register_no);
      formData.append("department", department);
      formData.append("year", year);
      formData.append("section", section);

      if (photo) {
        formData.append("photo", photo); // ⭐ must match multer name
      }

      await API.post("/students", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Student Added Successfully");

      setShowForm(false);
      setName("");
      setRegisterNo("");
      setDepartment("");
      setYear("");
      setSection("");
      setPhoto(null);

      fetchStudents();
    } catch (err) {
      console.log(err);
      alert("Error adding student");
    }
  };

  // ================= PROMOTE =================
  const handlePromoteYear = async () => {
    const confirmBox = window.confirm(
      "Promote all students & move final years to alumni?"
    );
    if (!confirmBox) return;

    try {
      await API.put("/students/promote");
      alert("Students Promoted 🎉");
      fetchStudents();
    } catch (err) {
      alert("Promotion failed");
    }
  };

  // ================= ONLY ACTIVE =================
  const activeStudents = students.filter((s) => s.status === "active");

  // ================= GROUP =================
  const grouped = activeStudents.reduce((acc, s) => {
    const dept = s.department || "Not Set";
    const y = s.year || "Not Set";
    const sec = s.section || "Not Set";

    if (!acc[dept]) acc[dept] = {};
    if (!acc[dept][y]) acc[dept][y] = {};
    if (!acc[dept][y][sec]) acc[dept][y][sec] = [];

    acc[dept][y][sec].push(s);
    return acc;
  }, {});

  return (
    <div style={{ padding: "24px" }}>
      {/* ================= HEADER ================= */}
      <div style={headerStyle}>
        <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>Students</h2>

        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={handlePromoteYear} style={promoteBtn}>
            🚀 Promote Year
          </button>

          <button onClick={() => setShowForm(!showForm)} style={addBtn}>
            + Add Student
          </button>
        </div>
      </div>

      {/* ================= FORM ================= */}
      {showForm && (
        <div style={formBox}>
          <h3 style={{ marginBottom: "10px" }}>Add Student</h3>

          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Register No"
            value={register_no}
            onChange={(e) => setRegisterNo(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Section"
            value={section}
            onChange={(e) => setSection(e.target.value)}
            style={inputStyle}
          />

          {/* ⭐ PHOTO UPLOAD */}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhoto(e.target.files[0])}
            style={inputStyle}
          />

          <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
            <button onClick={handleAddStudent} style={saveBtn}>
              Save
            </button>

            <button onClick={() => setShowForm(false)} style={cancelBtn}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* ================= FOLDER VIEW ================= */}
      <div style={listBox}>
        {Object.keys(grouped).length === 0 ? (
          <p>No active students found.</p>
        ) : (
          Object.keys(grouped).map((dept) => (
            <div key={dept} style={{ marginBottom: "10px" }}>
              <div
                style={folderTitle}
                onClick={() =>
                  setOpenDept((prev) => ({ ...prev, [dept]: !prev[dept] }))
                }
              >
                {openDept[dept] ? "📂" : "📁"} {dept}
              </div>

              {openDept[dept] &&
                Object.keys(grouped[dept]).map((yearKey) => (
                  <div key={yearKey} style={{ marginLeft: "20px" }}>
                    <div
                      style={folderSubTitle}
                      onClick={() =>
                        setOpenYear((prev) => ({
                          ...prev,
                          [`${dept}-${yearKey}`]:
                            !prev[`${dept}-${yearKey}`],
                        }))
                      }
                    >
                      {openYear[`${dept}-${yearKey}`] ? "📂" : "📁"} Year{" "}
                      {yearKey}
                    </div>

                    {openYear[`${dept}-${yearKey}`] &&
                      Object.keys(grouped[dept][yearKey]).map((secKey) => (
                        <div key={secKey} style={{ marginLeft: "20px" }}>
                          <div
                            style={{ cursor: "pointer" }}
                            onClick={() =>
                              setOpenSection((prev) => ({
                                ...prev,
                                [`${dept}-${yearKey}-${secKey}`]:
                                  !prev[
                                    `${dept}-${yearKey}-${secKey}`
                                  ],
                              }))
                            }
                          >
                            {openSection[
                              `${dept}-${yearKey}-${secKey}`
                            ]
                              ? "📄"
                              : "📁"}{" "}
                            Section {secKey}
                          </div>

                          {openSection[
                            `${dept}-${yearKey}-${secKey}`
                          ] &&
                            grouped[dept][yearKey][secKey].map((s) => (
                              <div key={s.id} style={studentRow}>
                                {s.name} - {s.register_no}
                              </div>
                            ))}
                        </div>
                      ))}
                  </div>
                ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ================= STYLES =================
const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px",
};

const formBox = {
  background: "#fff",
  padding: "16px",
  borderRadius: "10px",
  marginBottom: "20px",
  border: "1px solid #ddd",
  maxWidth: "500px",
};

const listBox = {
  background: "#fff",
  padding: "16px",
  borderRadius: "10px",
  border: "1px solid #ddd",
};

const folderTitle = {
  cursor: "pointer",
  fontWeight: "bold",
};

const folderSubTitle = {
  cursor: "pointer",
  fontWeight: "600",
};

const studentRow = {
  marginLeft: "20px",
  borderBottom: "1px solid #eee",
  padding: "6px 0",
};

const inputStyle = {
  width: "100%",
  padding: "8px",
  marginBottom: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const saveBtn = {
  backgroundColor: "green",
  color: "white",
  padding: "8px 12px",
  borderRadius: "6px",
  border: "none",
};

const cancelBtn = {
  backgroundColor: "red",
  color: "white",
  padding: "8px 12px",
  borderRadius: "6px",
  border: "none",
};

const promoteBtn = {
  backgroundColor: "#7c3aed",
  color: "white",
  padding: "10px 16px",
  borderRadius: "8px",
  fontWeight: "600",
  border: "none",
};

const addBtn = {
  backgroundColor: "#1d4ed8",
  color: "white",
  padding: "10px 16px",
  borderRadius: "8px",
  fontWeight: "600",
  border: "none",
};

export default Students;
