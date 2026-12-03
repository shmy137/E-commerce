import React, { createContext, useState } from "react";
import { adminLogin } from "../services/adminService";

const AuthAdminContext = createContext(null);

function AdminAuthProvider({ children }) {
 
  const [admin, setAdmin] = useState(() => {
    const savedAdmin = localStorage.getItem("admin");
    return savedAdmin ? JSON.parse(savedAdmin) : null;
  });

  async function login(email, password) {
    const adminData = await adminLogin(email, password);
    setAdmin(adminData);
    localStorage.setItem("admin", JSON.stringify(adminData));

    return adminData;
  }

  async function logout() {
    setAdmin(null);
    localStorage.removeItem("admin");
  }

  return (
    <div>
      <AuthAdminContext.Provider value={{ admin, login, logout }}>
        
        {children}
      </AuthAdminContext.Provider>
    </div>
  );
}

export default AdminAuthProvider
export {  AuthAdminContext };
