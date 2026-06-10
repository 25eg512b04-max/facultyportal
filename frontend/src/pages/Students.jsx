function Students() {
  const students = [
    {
      id: 1,
      name: "Rahul Sharma",
      attendance: "92%",
      score: "88%",
      participation: "High",
      risk: "Low",
    },
    {
      id: 2,
      name: "Priya Verma",
      attendance: "75%",
      score: "68%",
      participation: "Medium",
      risk: "Medium",
    },
    {
      id: 3,
      name: "Arjun Singh",
      attendance: "60%",
      score: "45%",
      participation: "Low",
      risk: "High",
    },
  ];
const analysisData = [
  {
    subject: "Attendance",
    strength: "Rahul Sharma",
    weakness: "Arjun Singh",
  },
  {
    subject: "Performance",
    strength: "Rahul Sharma",
    weakness: "Arjun Singh",
  },
  {
    subject: "Participation",
    strength: "Rahul Sharma",
    weakness: "Arjun Singh",
  },
];

// 📈 Improvement trend (simple simulation)
const improvementTrend = [
  { month: "Jan", value: 60 },
  { month: "Feb", value: 65 },
  { month: "Mar", value: 70 },
  { month: "Apr", value: 75 },
];
  return (
    <div>
      <h1>Student Analytics</h1>
      <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: "20px",
    marginBottom: "20px",
  }}
>
  <SummaryCard title="High Risk" value="1" color="#DC2626" />
  <SummaryCard title="Medium Risk" value="1" color="#FACC15" />
  <SummaryCard title="Low Risk" value="1" color="#16A34A" />
</div>
<div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginTop: "20px",
  }}
>
  {/* Strength & Weakness */}
  <div
    style={{
      background: "white",
      padding: "20px",
      borderRadius: "15px",
    }}
  >
    <h3>Strength & Weakness Analysis</h3>

    {analysisData.map((item, index) => (
      <div
        key={index}
        style={{
          marginTop: "15px",
          padding: "10px",
          border: "1px solid #eee",
          borderRadius: "10px",
        }}
      >
        <h4>{item.subject}</h4>

        <p style={{ color: "#16A34A" }}>
          ✅ Strength: {item.strength}
        </p>

        <p style={{ color: "#DC2626" }}>
          ❌ Weakness: {item.weakness}
        </p>
      </div>
    ))}
  </div>

  {/* Improvement Trend */}
  <div
    style={{
      background: "white",
      padding: "20px",
      borderRadius: "15px",
    }}
  >
    <h3>Improvement Trend</h3>

    {improvementTrend.map((item, index) => (
      <div
        key={index}
        style={{ marginTop: "15px" }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>{item.month}</span>
          <span>{item.value}%</span>
        </div>

        <div
          style={{
            height: "8px",
            background: "#E5E7EB",
            borderRadius: "10px",
            marginTop: "5px",
          }}
        >
          <div
            style={{
              width: `${item.value}%`,
              height: "100%",
              background: "#2563EB",
              borderRadius: "10px",
            }}
          />
        </div>
      </div>
    ))}
  </div>
</div>
      <table
        style={{
          width: "100%",
          marginTop: "20px",
          borderCollapse: "collapse",
          background: "white",
        }}
      >
        <thead>
          <tr>
            <th style={tableStyle}>Student</th>
            <th style={tableStyle}>Attendance</th>
            <th style={tableStyle}>Performance</th>
            <th style={tableStyle}>Participation</th>
            <th style={tableStyle}>Risk Score</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td style={tableStyle}>{student.name}</td>
              <td style={tableStyle}>{student.attendance}</td>
              <td style={tableStyle}>{student.score}</td>
              <td style={tableStyle}>{student.participation}</td>
              <td style={tableStyle}>
  <span
    style={{
      padding: "6px 12px",
      borderRadius: "20px",
      color: "white",
      background:
        student.risk === "High"
          ? "#DC2626"
          : student.risk === "Medium"
          ? "#FACC15"
          : "#16A34A",
    }}
  >
    {student.risk}
  </span>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const tableStyle = {
  border: "1px solid #ddd",
  padding: "12px",
};
function SummaryCard({ title, value, color }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "15px",
        borderLeft: `5px solid ${color}`,
      }}
    >
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
}
export default Students;