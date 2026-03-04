import React from "react";
import { Outlet } from "react-router-dom";
import AdminNavbar from "../../components/AdminNavbar";

const AdminLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-yellow-400">
      <AdminNavbar />
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
