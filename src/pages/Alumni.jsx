import { useEffect, useState } from "react";
import API from "../api";

function Alumni() {
  const [students, setStudents] = useState([]);
  const [openBatch, setOpenBatch] = useState(null); // ⭐ track opened folder

  useEffect(() => {
    API.get("/students/alumni")
      .then((res) => setStudents(res.data))
      .catch((err) => console.log(err));
  }, []);

  // ================= GROUP BY PASSOUT YEAR =================
  const grouped = students.reduce((acc, s) => {
    const year = s.passout_year || "Unknown";
    if (!acc[year]) acc[year] = [];
    acc[year].push(s);
    return acc;
  }, {});

  // ================= TOGGLE FOLDER =================
  const toggleFolder = (year) => {
    if (openBatch === year) {
      setOpenBatch(null);
    } else {
      setOpenBatch(year);
    }
  };

  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>
        🎓 Alumni Students
      </h2>

      {Object.keys(grouped).length === 0 ? (
        <p>No alumni found.</p>
      ) : (
        Object.keys(grouped).map((year) => (
          <div key={year} style={{ marginBottom: "15px" }}>
            
            {/* ================= FOLDER HEADER ================= */}
            <div
              onClick={() => toggleFolder(year)}
              style={{
                cursor: "pointer",
                background: "#e0e7ff",
                padding: "12px",
                borderRadius: "8px",
                fontWeight: "bold",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>
                {openBatch === year ? "📂" : "📁"} Batch {year}
              </span>

              <span>({grouped[year].length})</span>
            </div>

            {/* ================= STUDENTS ================= */}
            {openBatch === year && (
              <div style={{ paddingLeft: "20px", marginTop: "10px" }}>
                {grouped[year].map((s) => (
                  <div
                    key={s.id}
                    style={{
                      padding: "8px 0",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    👤 {s.name} - {s.register_no} ({s.department})
                  </div>
                ))}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default Alumni;
