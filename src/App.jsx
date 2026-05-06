import { Navigate, Route, Routes } from "react-router-dom";
import TeacherDashboard from "./pages/TeacherDashboard";
import InstitutionDashboard from "./pages/InstitutionDashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard/profesor" replace />} />
      <Route path="/dashboard/profesor" element={<TeacherDashboard />} />
      <Route path="/dashboard/institucion" element={<InstitutionDashboard />} />
    </Routes>
  );
}

export default App;
