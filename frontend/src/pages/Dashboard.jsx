function Dashboard() {
  return (
    <div>
      <h1 style={{ marginBottom: "20px" }}>
        Dashboard
      </h1>

      {/* Top Stats */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
        }}
      >
        <StatCard title="My Sections" value="3" />
        <StatCard title="Total Students" value="186" />
        <StatCard title="Classes Today" value="5" />
        <StatCard title="Assessments" value="4" />
      </div>

      {/* Row 2 */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginTop: "25px",
        }}
      >
        <div style={cardStyle}>
          <h3>Class Performance Overview</h3>

          <div style={{ marginTop: "20px" }}>
            <p>Excellent (80-100%) — 82%</p>
            <p>Good (60-79%) — 12%</p>
            <p>Average (40-59%) — 5%</p>
            <p>Below (0-39%) — 1%</p>
          </div>
        </div>

        <div style={cardStyle}>
          <h3>Upcoming Classes</h3>

          <div style={{ marginTop: "20px" }}>
            <p>09:00 AM — Data Structures</p>
            <p>11:00 AM — Algorithms</p>
            <p>02:00 PM — Computer Networks</p>
          </div>
        </div>
      </div>

      {/* Row 3 */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginTop: "25px",
        }}
      >
        <div style={cardStyle}>
          <h3>Recent Reports</h3>

          <ul style={{ marginTop: "15px" }}>
            <li>Trees in Binary Tree</li>
            <li>Dynamic Programming</li>
            <li>Network Layer</li>
          </ul>
        </div>

        <div style={cardStyle}>
          <h3>Recent Assessments</h3>

          <ul style={{ marginTop: "15px" }}>
            <li>Unit 2 Quiz</li>
            <li>Mid Unit Test</li>
            <li>MCQ Practice</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "15px",
        boxShadow: "0px 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      <h4>{title}</h4>

      <h1
        style={{
          color: "#C8102E",
          marginTop: "10px",
        }}
      >
        {value}
      </h1>
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0px 2px 8px rgba(0,0,0,0.08)",
};

export default Dashboard;