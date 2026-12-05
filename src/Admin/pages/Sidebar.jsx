import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import useAdmin from "../hooks/useAdmin";

function Sidebar() {
  const { logout } = useAdmin();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/admin/login");
    } catch (error) {
      console.log(error);
    }
  };

  const navItems = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Products", path: "/admin/products" },
    { name: "Orders", path: "/admin/orders" },
    { name: "Customers", path: "/admin/customers" },
  ];

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col bg-primary p-5 text-white">
      <h2 className="mb-8 text-2xl font-bold">KICKHOUSE</h2>

      <nav className="flex flex-col gap-3">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `rounded-lg p-3 ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-800"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        className="mt-auto w-full rounded-lg bg-red-600 p-3 text-white hover:bg-red-700"
      >
        Sign out
      </button>
    </aside>
  );
}

export default Sidebar;