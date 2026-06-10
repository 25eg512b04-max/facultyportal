function TeachingInsights() {
  return (
    <div>
      <h1>AI Teaching Insights</h1>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "15px",
        }}
      >
        <h3>Teaching Effectiveness Score</h3>

        <h1
          style={{
            color: "#16A34A",
            marginTop: "10px",
          }}
        >
          84%
        </h1>

        <hr style={{ margin: "20px 0" }} />

        <h3>Recommended Actions</h3>

        <ul style={{ marginTop: "10px" }}>
          <li>Re-teach Trees using visual examples</li>
          <li>Increase quiz frequency</li>
          <li>Conduct problem-solving sessions</li>
          <li>Use peer-learning activities</li>
        </ul>

        <hr style={{ margin: "20px 0" }} />

        <h3>Common Misconceptions</h3>

        <ul>
          <li>Confusion between DFS and BFS</li>
          <li>Difficulty understanding Tree Traversal</li>
          <li>Weak understanding of Graph Representation</li>
        </ul>
      </div>
    </div>
  );
}

export default TeachingInsights;