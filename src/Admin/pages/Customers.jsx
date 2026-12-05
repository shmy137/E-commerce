import React, { useState } from "react";
import useCustomer from "../hooks/useCustomer";
import useAllOrders from "../hooks/useOrder";

function Customers() {
  const [page, setPage] = useState(1);
  const limit = 10;

  const {
    data,
    isLoading: customerLoading,
    error: customerError,
    isPlaceholderData,
  } = useCustomer(page, limit);

  const {
    data: orders = [],
    isLoading: orderLoading,
    error: orderError,
  } = useAllOrders();

  const customers = data?.data || [];
  const totalPages = data?.pages || 1;

  if (customerLoading || orderLoading) {
    return <p>Loading.....</p>;
  }

  if (customerError || orderError) {
    return <p>{customerError?.message || orderError?.message}</p>;
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Customers</h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-3 text-left">ID</th>
              <th className="border border-gray-300 p-3 text-left">Name</th>
              <th className="border border-gray-300 p-3 text-left">Email</th>
              <th className="border border-gray-300 p-3 text-left">Phone</th>
              <th className="border border-gray-300 p-3 text-left">
                Total Orders
              </th>
              <th className="border border-gray-300 p-3 text-left">
                Total Spent
              </th>
            </tr>
          </thead>

          <tbody>
            {customers.map((customer) => {
              const customerOrders = orders.filter(
                (order) => String(order.userId) === String(customer.id),
              );

              const totalSpent = customerOrders.reduce(
                (sum, order) => sum + Number(order.total || 0),
                0,
              );

              return (
                <tr key={customer.id}>
                  <td className="border border-gray-300 p-3">{customer.id}</td>

                  <td className="border border-gray-300 p-3">
                    {customer.name}
                  </td>

                  <td className="border border-gray-300 p-3">
                    {customer.email}
                  </td>

                  <td className="border border-gray-300 p-3">
                    {customer.phone}
                  </td>

                  <td className="border border-gray-300 p-3">
                    {customerOrders.length}
                  </td>

                  <td className="border border-gray-300 p-3">₹{totalSpent}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          onClick={() => setPage((prev) => prev - 1)}
          disabled={page === 1 || isPlaceholderData}
          className="rounded border px-4 py-2 disabled:opacity-40"
        >
          Previous
        </button>

        <span className="text-sm font-medium">
          Page {page} of {totalPages}
        </span>

        <button
          onClick={() => setPage((prev) => prev + 1)}
          disabled={page >= totalPages || isPlaceholderData}
          className="rounded border px-4 py-2 disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Customers;
