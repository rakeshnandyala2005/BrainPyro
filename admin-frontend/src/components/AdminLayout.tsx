// src/pages/admin/AdminLayout.tsx
import React from "react";
import { Outlet } from "react-router-dom";
import AdminNavbar from "./AdminNavbar";

const AdminLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar />
      <main className="p-6">
        <Outlet /> {/* This renders Dashboard, AddCourse, etc. */}
      </main>
    </div>
  );
};

export default AdminLayout;
