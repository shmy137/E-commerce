import React, { useState } from "react";
import { Menu } from "lucide-react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./Sidebar";

function AdminLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      <aside className="hidden h-screen w-64 shrink-0 md:block">
        <AdminSidebar />
      </aside>

      {isMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        >
          <div
            className="h-full w-72 max-w-[85vw] shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <AdminSidebar
              onNavigate={() => setIsMenuOpen(false)}
              onClose={() => setIsMenuOpen(false)}
            />
          </div>
        </div>
      )}

      <main className="flex min-w-0 flex-1 flex-col overflow-y-auto">
        <header className="sticky top-0 z-40 flex items-center border-b border-gray-200 bg-white px-4 py-3 md:hidden">
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100"
          >
            <Menu size={22} />
          </button>
        </header>
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
