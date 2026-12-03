
import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./Sidebar";

function Layout() {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />

      <main className="flex-1 p-8 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
