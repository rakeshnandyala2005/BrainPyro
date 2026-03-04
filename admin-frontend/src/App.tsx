// src/App.tsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import AddCourse from "./pages/admin/AddCourse";
import ManageCourses from "./pages/admin/ManageCourses";
import EditCourse from "./pages/admin/EditCourse";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        {/* 🔐 Login route (public) */}
        <Route path="/login" element={<Login />} />

        {/* 🔒 Protected admin routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="add-course" element={<AddCourse />} />
          <Route path="manage-courses" element={<ManageCourses />} />
          <Route path="edit-course/:id" element={<EditCourse />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
