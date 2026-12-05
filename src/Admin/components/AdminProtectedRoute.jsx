import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import useAdmin from "../hooks/useAdmin";

function AdminProtectedRoute() {
  const { admin } = useAdmin();

  return admin ? <Outlet /> : <Navigate to="/admin/login" replace />;
}

export default AdminProtectedRoute;