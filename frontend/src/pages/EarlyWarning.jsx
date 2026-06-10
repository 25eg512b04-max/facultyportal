function EarlyWarning() {
  const alerts = [
    {
      student: "Arjun Singh",
      type: "Attendance Decline",
      risk: "High",
    },
    {
      student: "Priya Verma",
      type: "Performance Drop",
      risk: "Medium",
    },
    {
      student: "Rahul Sharma",
      type: "Low Engagement",
      risk: "Low",
    },
  ];

  return (
    <div>
      <h1>Early Warning System</h1>

      {alerts.map((alert, index) => (
        <div
          key={index}
          style={{
            background: "white",
            padding: "20px",
            marginTop: "15px",
            borderRadius: "15px",
            borderLeft:
              alert.risk === "High"
                ? "6px solid #DC2626"
                : alert.risk === "Medium"
                ? "6px solid #FACC15"
                : "6px solid #16A34A",
          }}
        >
          <h3>{alert.student}</h3>

          <p>{alert.type}</p>

          <strong>Risk: {alert.risk}</strong>

          <p style={{ marginTop: "10px" }}>
            Recommended Intervention:
            Schedule mentoring session and monitor progress.
          </p>
        </div>
      ))}
    </div>
  );
}

export default EarlyWarning;