import { useQuery } from '@tanstack/react-query';
import React from 'react'

async function AdminDashboard() {

    const [ordersRes, usersRes, productsRes] = await Promise.all([
    fetch("http://localhost:3000/orders"),
    fetch("http://localhost:3000/users"),
    fetch("http://localhost:3000/shoes"),
  ]);

  if (!ordersRes.ok || !usersRes.ok || !productsRes.ok) {
    throw new Error("Failed to fetch dashboard data");
  }
 const orders = await ordersRes.json();
  const users = await usersRes.json();
  const products = await productsRes.json();

  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );


  return {
    totalRevenue,
    totalUsers: users.length,
    totalProducts: products.length,
    totalOrders: orders.length,
  };
}

function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboardStats"],
    queryFn: AdminDashboard,
  });
}

export default useDashboardStats;
