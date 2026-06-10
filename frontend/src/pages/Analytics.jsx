import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

function Analytics() {
  const pieData = [
    { name: "Excellent", value: 62 },
    { name: "Good", value: 24 },
    { name: "Average", value: 10 },
    { name: "Below", value: 4 },
  ];

  const COLORS = [
    "#16A34A",
    "#84CC16",
    "#FACC15",
    "#DC2626",
  ];
const heatmapData = [
  { topic: "Arrays", value: 90 },
  { topic: "Linked Lists", value: 85 },
  { topic: "Stacks", value: 75 },
  { topic: "Queues", value: 70 },
  { topic: "Trees", value: 40 },
  { topic: "Graphs", value: 45 },
];
  return (
    <div>
      <h1 style={{ marginBottom: "20px" }}>
        Analytics Overview
      </h1>

      {/* Top Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
        }}
      >
        <Card title="Class Average" value="82%" />
        <Card title="At Risk Students" value="7" />
        <Card title="Highest Score" value="95" />
        <Card title="Lowest Score" value="45" />
      </div>

      {/* Middle Section */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginTop: "25px",
        }}
      >
        <div style={cardStyle}>
          <h3>Topic Wise Analysis</h3>

          <Progress label="Arrays" value={90} color="#16A34A" />
          <Progress label="Linked Lists" value={85} color="#84CC16" />
          <Progress label="Stacks & Queues" value={75} color="#FACC15" />
          <Progress label="Trees" value={40} color="#DC2626" />
          <Progress label="Graphs" value={45} color="#DC2626" />
        </div>

        <div style={cardStyle}>
          <h3>Performance Distribution</h3>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={90}
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Insights */}
<div
  style={{
    background: "white",
    padding: "20px",
    borderRadius: "15px",
    marginTop: "25px",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.08)",
  }}
>
  <h3>Learning Heatmap</h3>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "15px",
      marginTop: "15px",
    }}
  >
    {heatmapData.map((item, index) => {
      const color =
        item.value >= 80
          ? "#16A34A"
          : item.value >= 60
          ? "#FACC15"
          : "#DC2626";

      return (
        <div
          key={index}
          style={{
            padding: "15px",
            borderRadius: "12px",
            background: color,
            color: "white",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          <div>{item.topic}</div>
          <div style={{ marginTop: "5px" }}>
            {item.value}%
          </div>
        </div>
      );
    })}
  </div>
</div>
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          marginTop: "25px",
          boxShadow: "0px 2px 8px rgba(0,0,0,0.08)",
        }}
      >
        <h3>AI Insights</h3>

        <p style={{ marginTop: "15px" }}>
          Most students are struggling with Trees and Graphs.
        </p>

        <p>
          Recommended:
          Re-teach Tree Traversals using visual examples.
        </p>

        <button
          style={{
            marginTop: "15px",
            background: "#C8102E",
            color: "white",
            border: "none",
            padding: "10px 16px",
            borderRadius: "8px",
          }}
        >
          View Detailed Report
        </button>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "15px",
        boxShadow: "0px 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      <h4>{title}</h4>
      <h2
        style={{
          color: "#C8102E",
          marginTop: "10px",
        }}
      >
        {value}
      </h2>
    </div>
  );
}

function Progress({
  label,
  value,
  color,
}) {
  return (
    <div style={{ marginTop: "15px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>{label}</span>
        <span>{value}%</span>
      </div>

      <div
        style={{
          height: "10px",
          background: "#E5E7EB",
          borderRadius: "10px",
          marginTop: "5px",
        }}
      >
        <div
          style={{
            width: `${value}%`,
            height: "100%",
            background: color,
            borderRadius: "10px",
          }}
        />
      </div>
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0px 2px 8px rgba(0,0,0,0.08)",
};

export default Analytics;