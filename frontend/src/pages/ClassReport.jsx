import { useState } from "react";

function ClassReport() {
  const [formData, setFormData] = useState({
    topic: "",
    learningOutcome: "",
    assignment: "",
    remarks: "",
    material: null, // 👈 NEW
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 👇 NEW: file handler
  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      material: e.target.files[0],
    });
  };

  const handleSubmit = () => {
    alert("Class Report Submitted Successfully!");

    console.log("REPORT DATA:");
    console.log(formData);

    if (formData.material) {
      console.log("Uploaded File:", formData.material.name);
    }
  };

  return (
    <div>
      <h1>Class Reporting</h1>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "20px",
        }}
      >
        {/* Topic */}
        <div style={{ marginBottom: "15px" }}>
          <label>Topic Covered</label>
          <input
            type="text"
            name="topic"
            value={formData.topic}
            onChange={handleChange}
            style={{ width: "100%", padding: "10px" }}
          />
        </div>

        {/* Learning Outcome */}
        <div style={{ marginBottom: "15px" }}>
          <label>Learning Outcome</label>
          <textarea
            name="learningOutcome"
            value={formData.learningOutcome}
            onChange={handleChange}
            style={{ width: "100%", padding: "10px" }}
          />
        </div>

        {/* Assignment */}
        <div style={{ marginBottom: "15px" }}>
          <label>Assignment Given</label>
          <input
            type="text"
            name="assignment"
            value={formData.assignment}
            onChange={handleChange}
            style={{ width: "100%", padding: "10px" }}
          />
        </div>

        {/* Remarks */}
        <div style={{ marginBottom: "15px" }}>
          <label>Remarks</label>
          <textarea
            name="remarks"
            value={formData.remarks}
            onChange={handleChange}
            style={{ width: "100%", padding: "10px" }}
          />
        </div>

        {/* 📁 NEW: Upload Notes / Material */}
        <div style={{ marginBottom: "15px" }}>
          <label>Upload Notes / Materials</label>
          <input
            type="file"
            onChange={handleFileChange}
            style={{ width: "100%", padding: "10px" }}
          />
          {formData.material && (
            <p style={{ marginTop: "5px", color: "green" }}>
              Selected: {formData.material.name}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          style={{
            padding: "12px 20px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Submit Report
        </button>
      </div>
    </div>
  );
}

export default ClassReport;