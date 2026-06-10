import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import EarlyWarning from "./pages/EarlyWarning";
import Communication from "./pages/Communication";
import TeachingInsights from "./pages/TeachingInsights";

import Dashboard from "./pages/Dashboard";
import Sections from "./pages/Sections";
import ClassReport from "./pages/ClassReport";
import AIAssistant from "./pages/AIAssistant";
import Assessments from "./pages/Assessments";
import Analytics from "./pages/Analytics";
import Students from "./pages/Students";
import Reports from "./pages/Reports";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />

      <Route
        path="/dashboard"
        element={<MainLayout><Dashboard/></MainLayout>}
      />

      <Route
        path="/sections"
        element={
          <MainLayout>
            <Sections />
          </MainLayout>
        }
      />

      <Route
        path="/class-report"
        element={
          <MainLayout>
            <ClassReport />
          </MainLayout>
        }
      />

      <Route
        path="/ai-assistant"
        element={
          <MainLayout>
            <AIAssistant />
          </MainLayout>
        }
      />

      <Route
        path="/assessments"
        element={
          <MainLayout>
            <Assessments />
          </MainLayout>
        }
      />

      <Route
        path="/analytics"
        element={
          <MainLayout>
            <Analytics />
          </MainLayout>
        }
      />

      <Route
        path="/students"
        element={
          <MainLayout>
            <Students />
          </MainLayout>
        }
      />

      <Route
        path="/reports"
        element={
          <MainLayout>
            <Reports />
          </MainLayout>
        }
      />
      <Route
  path="/early-warning"
  element={
    <MainLayout>
      <EarlyWarning />
    </MainLayout>
  }
/>

<Route
  path="/communication"
  element={
    <MainLayout>
      <Communication />
    </MainLayout>
  }
/>

<Route
  path="/teaching-insights"
  element={
    <MainLayout>
      <TeachingInsights />
    </MainLayout>
  }
/>
    </Routes>
  
  );
}

export default App;

