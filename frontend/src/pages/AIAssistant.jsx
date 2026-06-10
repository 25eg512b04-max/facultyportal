import { useState } from "react";

function AIAssistant() {
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [type, setType] = useState("Unit Test");
  const [difficulty, setDifficulty] = useState("Medium");
  const [bloomLevel, setBloomLevel] = useState("Understand");
  const [output, setOutput] = useState("");

  const generateQuestions = async () => {
    if (!subject || !topic) {
      setOutput("⚠️ Please enter Subject and Topic");
      return;
    }

    setOutput("Generating AI content...");

    try {
      const res = await fetch("http://localhost:5000/generate-questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subject,
          topic,
          type,
          difficulty,
          bloomLevel,
        }),
      });

      const data = await res.json();
      setOutput(data.questions);
    } catch (err) {
      setOutput("❌ Failed to connect to AI backend");
    }
  };

  return (
    <div>
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          marginBottom: "20px",
        }}
      >
        <h1>AI Teaching Assistant</h1>
      </div>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
        }}
      >
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          type="text"
          placeholder="Topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        >
          <option>Unit Test</option>
          <option>Assignment</option>
          <option>Descriptive Questions</option>
          <option>Coding Questions</option>
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        >
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        <select
          value={bloomLevel}
          onChange={(e) => setBloomLevel(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        >
          <option>Remember</option>
          <option>Understand</option>
          <option>Apply</option>
          <option>Analyze</option>
          <option>Evaluate</option>
          <option>Create</option>
        </select>

        <button
          onClick={generateQuestions}
          style={{
            background: "#C8102E",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Generate AI Content
        </button>

        {output && (
          <div
            style={{
              marginTop: "20px",
              background: "#f8fafc",
              padding: "15px",
              borderRadius: "10px",
            }}
          >
            {typeof output === "string" ? (
              <p>{output}</p>
            ) : (
              <div>
                <h3>{output.title}</h3>
                <p><b>Topic:</b> {output.topic}</p>
                <p><b>Difficulty:</b> {output.difficulty}</p>
                <p><b>Bloom Level:</b> {output.bloom}</p>

                <hr />

                <h4>Generated Questions</h4>
                <ul>
                  {output.questions.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AIAssistant;