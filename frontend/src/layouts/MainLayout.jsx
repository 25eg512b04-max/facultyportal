import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function MainLayout({ children }) {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div
  style={{
    flex: 1,
    background: "#f4f5f7",
    padding: "25px",
    minHeight: "100vh",
  }}
>
        <Navbar />

        {children}
      </div>
    </div>
  );
}

export default MainLayout;
