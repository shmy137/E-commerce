
import React from "react";

import StatCard from "../components/cards";
import useDashboardStats from "../hooks/useDashboardStats";

function Dashboard() {
  const { data, isLoading, error } = useDashboardStats();

  if (isLoading) return <p>Loading dashboard...</p>;

  if (error) return <p>{error.message}</p>;

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${data.totalRevenue.toLocaleString("en-IN")}`,
      
    },
    {
      title: "Total Users",
      value: data.totalUsers,
      
    },
    {
      title: "Total Products",
      value: data.totalProducts,
      
    },
    {
      title: "Total Orders",
      value: data.totalOrders,
    
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            
          />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
