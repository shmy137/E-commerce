import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./Sidebar";

function AdminLayout() {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 h-screen shrink-0 bg-[#171719]">
        <AdminSidebar />
      </aside>

      {/* Outlet area */}
      <main className="flex-1 min-w-0 h-screen overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;