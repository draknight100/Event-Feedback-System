
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import CustomerRegister from "./pages/CustomerRegister";
import Feedback from "./pages/Feedback";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<CustomerRegister />} />

        {/* Combined Student and Admin Login */}
        <Route path="/login" element={<Login />} />

        {/* Old login links now open the combined login page */}
        <Route path="/customer-login" element={<Login />} />
        <Route path="/admin-login" element={<Login />} />

        <Route path="/feedback" element={<Feedback />} />

        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
