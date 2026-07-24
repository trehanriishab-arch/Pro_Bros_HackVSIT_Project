import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Finance from "./pages/Finance";
import Education from "./pages/Education";
import Investments from "./pages/Investments";
import TimeManagement from "./pages/TimeManagement";
import Profile from "./pages/Profile";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/finance" element={<Finance />} />
      <Route path="/education" element={<Education />} />
      <Route path="/investments" element={<Investments />} />
      <Route path="/timemanagement" element={<TimeManagement />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}

export default AppRoutes;