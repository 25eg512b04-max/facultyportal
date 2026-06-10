import { useState } from "react";

function Sections() {
  const [activeSection, setActiveSection] = useState(null);

  const sections = [
    {
      name: "CSE-A",
      subject: "Algorithms",
      students: 58,
      performance: 76,
      attendance: 88,
      roster: ["Aarav", "Meena", "John", "Sara", "Kiran"],
    },
    {
      name: "CSE-B",
      subject: "Data Structures",
      students: 60,
      performance: 82,
      attendance: 91,
      roster: ["Ravi", "Anita", "David", "Neha"],
    },
    {
      name: "CSE-C",
      subject: "Computer Networks",
      students: 40,
      performance: 85,
      attendance: 84,
      roster: ["Arjun", "Priya", "Vikram"],
    },
    {
      name: "CSE-D",
      subject: "Database Systems",
      students: 28,
      performance: 79,
      attendance: 90,
      roster: ["Sneha", "Imran", "Kavya"],
    },
  ];

  return (
    <div>
      <h1 style={{ marginBottom: "20px" }}>My Sections</h1>

      {sections.map((section, index) => {
        const isOpen = activeSection === index;

        return (
          <div
            key={index}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "15px",
              marginBottom: "15px",
              boxShadow: "0px 2px 8px rgba(0,0,0,0.08)",
              cursor: "pointer",
            }}
          >
            {/* Top Section */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onClick={() =>
                setActiveSection(isOpen ? null : index)
              }
            >
              <div>
                <h2 style={{ color: "#C8102E" }}>
                  {section.name}
                </h2>
                <p>{section.subject}</p>
                <p style={{ color: "#666" }}>
                  {section.students} Students
                </p>
              </div>

              <div style={{ textAlign: "right" }}>
                <h2 style={{ color: "#16A34A" }}>
                  {section.performance}%
                </h2>
                <p>Performance</p>
              </div>
            </div>

            {/* Expanded View */}
            {isOpen && (
              <div style={{ marginTop: "15px" }}>
                {/* Performance Overview */}
                <div
                  style={{
                    padding: "10px",
                    background: "#F3F4F6",
                    borderRadius: "10px",
                    marginBottom: "10px",
                  }}
                >
                  <h4>Section Performance Overview</h4>
                  <p>
                    Avg Score: {section.performance}% | Attendance:{" "}
                    {section.attendance}%
                  </p>
                </div>

                {/* Attendance Overview */}
                <div
                  style={{
                    padding: "10px",
                    background: "#EFF6FF",
                    borderRadius: "10px",
                    marginBottom: "10px",
                  }}
                >
                  <h4>Attendance Overview</h4>
                  <p>
                    Overall Attendance Rate: {section.attendance}%
                  </p>
                </div>

                {/* Student Roster */}
                <div
                  style={{
                    padding: "10px",
                    background: "#F0FDF4",
                    borderRadius: "10px",
                  }}
                >
                  <h4>Student Roster</h4>
                  <ul>
                    {section.roster.map((student, i) => (
                      <li key={i}>{student}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Sections;