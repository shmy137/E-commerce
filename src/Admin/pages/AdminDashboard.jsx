
import React from "react";

import StatCard from "../components/cards";
import useDashboardStats from "../hooks/useDashboardStats";
import useCustomer from "../hooks/useCustomer";
import useAdminProduct from "../hooks/useProduct";
import useOrder from "../hooks/useOrder";

function Dashboard() {
  const { data, isLoading, error } = useDashboardStats();

  // Latest customers
  const {
    data: customerData,
    isLoading: customerLoading,
  } = useCustomer(1, 5);



  const {
  data: orderData,
  isLoading: orderLoading,
} = useOrder(1, 1000);

const orders = orderData?.data || [];


  const totalRevenue = orders
  .filter(
    (order) =>
      ["shipped", "delivered"].includes(
        order.status?.toLowerCase()
      )
  )
  .reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );


  // Products
  const {
    data: products = [],
    isLoading: productLoading,
  } = useAdminProduct();

 if (isLoading || orderLoading) {
  return <p className="p-6">Loading dashboard...</p>;
}

  if (error) return <p className="p-6 text-red-600">{error.message}</p>;

  const customers = [...(customerData?.data || [])].sort(
  (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
);

  const lowStockProducts = products.filter((product) => {
    const quantity = Number(product.quantity || 0);
    return quantity > 0 && quantity <= 5;
  });

  const outOfStockProducts = products.filter(
    (product) => Number(product.quantity || 0) <= 0
  );

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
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
    <div className="min-h-full bg-gray-50 p-6">

      {/* Dashboard Heading */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Overview of your store performance and inventory.
        </p>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
          />
        ))}
      </div>

      {/* Dashboard Content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* New Users Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm xl:col-span-2">

          <div className="border-b border-gray-200 px-6 py-4">
            <h2 className="font-semibold text-gray-800">
              New Users
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Recently registered customers
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full whitespace-nowrap text-sm">

              <thead>
                <tr className="bg-gray-100 text-gray-600">
                  <th className="px-6 py-4 text-left font-semibold">
                    ID
                  </th>
                  <th className="px-6 py-4 text-left font-semibold">
                    Name
                  </th>
                  <th className="px-6 py-4 text-left font-semibold">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left font-semibold">
                    Phone
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {customerLoading ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                      Loading customers...
                    </td>
                  </tr>
                ) : customers.length > 0 ? (
                  customers.map((customer) => (
                    <tr
                      key={customer.id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 font-medium text-gray-500">
                        #{customer.id}
                      </td>

                      <td className="px-6 py-4 font-semibold text-gray-800">
                        {customer.name}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {customer.email}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {customer.phone || "N/A"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                      No customers found.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        </div>

        {/* Stock Alerts */}
        <div className="flex flex-col gap-6">

          {/* Low Stock */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
              <div>
                <h2 className="font-semibold text-gray-800">
                  Low Stock
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Products running low
                </p>
              </div>

              <span className="rounded-full bg-yellow-50 px-3 py-1 text-xs font-semibold text-yellow-700">
                {lowStockProducts.length}
              </span>
            </div>

            <div className="max-h-64 overflow-y-auto p-4">
              {productLoading ? (
                <p className="py-4 text-center text-sm text-gray-500">
                  Loading products...
                </p>
              ) : lowStockProducts.length > 0 ? (
                <div className="space-y-4">
                  {lowStockProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-11 w-11 rounded-lg border object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-gray-800">
                          {product.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {product.category}
                        </p>
                      </div>

                      <span className="whitespace-nowrap text-xs font-semibold text-yellow-600">
                        {product.quantity} left
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="py-4 text-center text-sm text-gray-500">
                  No low stock products.
                </p>
              )}
            </div>
          </div>

          {/* Out of Stock */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
              <div>
                <h2 className="font-semibold text-gray-800">
                  Out of Stock
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Products currently unavailable
                </p>
              </div>

              <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                {outOfStockProducts.length}
              </span>
            </div>

            <div className="max-h-64 overflow-y-auto p-4">
              {productLoading ? (
                <p className="py-4 text-center text-sm text-gray-500">
                  Loading products...
                </p>
              ) : outOfStockProducts.length > 0 ? (
                <div className="space-y-4">
                  {outOfStockProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-11 w-11 rounded-lg border object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-gray-800">
                          {product.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {product.category}
                        </p>
                      </div>

                      <span className="whitespace-nowrap text-xs font-semibold text-red-600">
                        Out of stock
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="py-4 text-center text-sm text-gray-500">
                  No out of stock products.
                </p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;
