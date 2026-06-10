import { jsPDF } from "jspdf";

function Reports() {
  const generatePDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("FacultyOS Academic Report", 20, 20);

    doc.setFontSize(12);

    doc.text("Class: CSE-A", 20, 40);
    doc.text("Students: 60", 20, 50);
    doc.text("Attendance: 89%", 20, 60);
    doc.text("Average Performance: 82%", 20, 70);

    doc.text("Weak Topics:", 20, 90);
    doc.text("- Trees", 30, 100);
    doc.text("- Graphs", 30, 110);

    doc.text("Recommended Actions:", 20, 130);
    doc.text("- Conduct revision sessions", 30, 140);
    doc.text("- Assign additional practice", 30, 150);

    doc.save("FacultyOS_Report.pdf");
  };

  return (
    <div>
      <h1>Reports</h1>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "20px",
        }}
      >
        <h2>Academic Reports</h2>

        <p>Class Reports</p>
        <p>Unit-wise Reports</p>
        <p>Semester Analytics</p>
        <p>Performance Comparison</p>

        <button
          onClick={generatePDF}
          style={{
            marginTop: "20px",
            padding: "12px 20px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Download PDF Report
        </button>
      </div>
    </div>
  );
}

export default Reports;