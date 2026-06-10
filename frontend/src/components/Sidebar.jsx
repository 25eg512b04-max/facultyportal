import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "My Sections", path: "/sections" },
    { name: "Class Reporting", path: "/class-report" },
    { name: "AI Assistant", path: "/ai-assistant" },
    { name: "Assessments", path: "/assessments" },
    { name: "Analytics", path: "/analytics" },
    { name: "Students", path: "/students" },
    { name: "Reports", path: "/reports" },
    {
  name: "Early Warning",
  path: "/early-warning",
},
{
  name: "Teaching Insights",
  path: "/teaching-insights",
},
{
  name: "Communication",
  path: "/communication",
},
  ];

  return (
    <div
      style={{
        width: "260px",
        minHeight: "100vh",
        background: "#C8102E",
        color: "white",
        padding: "20px",
      }}
    >
      <div style={{ marginBottom: "40px" }}>
        <h2>FacultyOS</h2>
        <p style={{ fontSize: "12px" }}>
          AI Powered Teaching Portal
        </p>
      </div>

      <div
        style={{
          marginBottom: "30px",
          padding: "10px",
          background: "rgba(255,255,255,0.1)",
          borderRadius: "10px",
        }}
      >
        <strong>Dr. Faculty</strong>
        <p style={{ fontSize: "12px" }}>
          Professor
        </p>
      </div>

      {menu.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          style={{
            display: "block",
            padding: "12px",
            marginBottom: "8px",
            borderRadius: "10px",
            color: "white",
            background:
              location.pathname === item.path
                ? "#FACC15"
                : "transparent",
          }}
        >
          {item.name}
        </Link>
      ))}
    </div>
  );
}

export default Sidebar;