import { useState, useEffect } from "react";

function Assessments() {
  const [schedule, setSchedule] = useState("");

  const [assessments, setAssessments] = useState([
    {
      id: 1,
      title: "Recursion Quiz",
      duration: 30 * 60,
      status: "Draft",
      scheduledAt: "",
      autoEvaluation: false,
      remainingTime: 30 * 60,
      result: "",
    },
    {
      id: 2,
      title: "Binary Trees Test",
      duration: 45 * 60,
      status: "Published",
      scheduledAt: "2026-06-12 10:00",
      autoEvaluation: true,
      remainingTime: 45 * 60,
      result: "",
    },
  ]);

  // 🎯 Auto Evaluation Logic
  const evaluateTest = () => {
    const score = Math.floor(Math.random() * 31) + 70;

    if (score >= 90) return `${score}/100 - Excellent`;
    if (score >= 80) return `${score}/100 - Good`;
    return `${score}/100 - Needs Improvement`;
  };

  // ⏱ TIMER + AUTO SUBMIT + AUTO EVAL
  useEffect(() => {
    const interval = setInterval(() => {
      setAssessments((prev) =>
        prev.map((a) => {
          // already submitted
          if (a.status === "Submitted") return a;

          if (a.remainingTime > 0) {
            return {
              ...a,
              remainingTime: a.remainingTime - 1,
            };
          }

          // 🚨 AUTO SUBMIT + AUTO EVALUATE
          return {
            ...a,
            status: "Submitted",
            remainingTime: 0,
            result: evaluateTest(),
          };
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const scheduleTest = (id) => {
    if (!schedule) return;

    setAssessments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, scheduledAt: schedule } : a
      )
    );
  };

  const toggleAutoEvaluation = (id) => {
    setAssessments((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, autoEvaluation: !a.autoEvaluation }
          : a
      )
    );
  };

  return (
    <div>
      <h1>Assessment Management</h1>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "20px",
        }}
      >
        <h3>Generated Assessments</h3>

        <div style={{ marginBottom: "15px" }}>
          <input
            type="datetime-local"
            value={schedule}
            onChange={(e) => setSchedule(e.target.value)}
            style={{ padding: "8px" }}
          />
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={tableStyle}>Title</th>
              <th style={tableStyle}>Duration</th>
              <th style={tableStyle}>Status</th>
              <th style={tableStyle}>Scheduled</th>
              <th style={tableStyle}>Auto Eval</th>
              <th style={tableStyle}>Timer</th>
              <th style={tableStyle}>Result</th>
              <th style={tableStyle}>Action</th>
            </tr>
          </thead>

          <tbody>
            {assessments.map((item) => (
              <tr key={item.id}>
                <td style={tableStyle}>{item.title}</td>

                <td style={tableStyle}>{item.duration / 60} mins</td>

                <td style={tableStyle}>
                  <span
                    style={{
                      padding: "6px 12px",
                      borderRadius: "20px",
                      color: "white",
                      background:
                        item.status === "Published"
                          ? "#16A34A"
                          : item.status === "Submitted"
                          ? "#2563EB"
                          : "#FACC15",
                    }}
                  >
                    {item.status}
                  </span>
                </td>

                <td style={tableStyle}>
                  {item.scheduledAt || "Not Scheduled"}
                </td>

                <td style={tableStyle}>
                  <span
                    onClick={() => toggleAutoEvaluation(item.id)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "20px",
                      color: "white",
                      background: item.autoEvaluation
                        ? "#16A34A"
                        : "#6B7280",
                      cursor: "pointer",
                    }}
                  >
                    {item.autoEvaluation ? "ON" : "OFF"}
                  </span>
                </td>

                <td style={tableStyle}>
                  <span
                    style={{
                      fontWeight: "bold",
                      color:
                        item.remainingTime < 60 ? "red" : "#111",
                    }}
                  >
                    {formatTime(item.remainingTime)}
                  </span>
                </td>

                <td style={tableStyle}>
                  {item.result || "-"}
                </td>

                <td style={tableStyle}>
                  <button
                    onClick={() => scheduleTest(item.id)}
                    style={{
                      background: "#F59E0B",
                      color: "white",
                      border: "none",
                      padding: "6px 10px",
                      borderRadius: "8px",
                    }}
                  >
                    Schedule
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const tableStyle = {
  border: "1px solid #ddd",
  padding: "10px",
};

export default Assessments;