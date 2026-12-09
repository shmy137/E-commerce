
import React, { useState } from "react";
import useCustomer from "../hooks/useCustomer";
import useAllOrders from "../hooks/useOrder";
import useUpdateCustomerBlockStatus from "../hooks/useUpdateCustomerBlockStatus";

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
    data: orderData,
    isLoading: orderLoading,
    error: orderError,
  } = useAllOrders();
  const orders = orderData?.data || [];
  const {
    mutate: updateBlockStatus,
    variables: pendingBlockUpdate,
    isPending: isUpdatingBlockStatus,
    error: blockUpdateError,
  } = useUpdateCustomerBlockStatus();

  // const customers = data?.data || [];
const customers = [...(data?.data || [])].sort(
  (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
);
  const totalPages = data?.pages || 1;

  if (customerLoading || orderLoading) {
    return <p className="p-6 text-gray-500">Loading customers...</p>;
  }

  if (customerError || orderError) {
    return (
      <p className="p-6 text-red-500">
        {customerError?.message || orderError?.message}
      </p>
    );
  }

  return (
    <div className="min-h-full bg-gray-50 p-6">
      {/* Heading */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Customers
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Manage your customers and track their purchases.
        </p>
      </div>

      {/* Customers Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-100 text-gray-600">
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
                <th className="px-6 py-4 text-center font-semibold">
                  Total Orders
                </th>
                <th className="px-6 py-4 text-right font-semibold">
                  Total Spent
                </th>
                <th className="px-6 py-4 text-center font-semibold">
                  Account
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {customers.length > 0 ? (
                customers.map((customer) => {
                  const customerOrders = orders.filter(
                    (order) =>
                      String(order.userId) === String(customer.id)
                  );

                  const totalSpent = customerOrders.reduce(
                    (sum, order) =>
                      sum + Number(order.total || 0),
                    0
                  );

                  return (
                    <tr
                      key={customer.id}
                      className="transition-colors hover:bg-gray-50"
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

                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                          {customerOrders.length}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-right font-semibold text-gray-800">
                        ₹{totalSpent.toLocaleString("en-IN")}
                      </td>

                      <td className="px-6 py-4 text-center">
                        <button
                          type="button"
                          onClick={() =>
                            updateBlockStatus({
                              id: customer.id,
                              isBlocked: !customer.isBlocked,
                            })
                          }
                          disabled={
                            isUpdatingBlockStatus &&
                            pendingBlockUpdate?.id === customer.id
                          }
                          className={`rounded-lg px-3 py-2 text-xs font-semibold transition disabled:cursor-wait disabled:opacity-50 ${
                            customer.isBlocked
                              ? "bg-green-50 text-green-700 hover:bg-green-100"
                              : "bg-red-50 text-red-700 hover:bg-red-100"
                          }`}
                        >
                          {isUpdatingBlockStatus &&
                          pendingBlockUpdate?.id === customer.id
                            ? "Updating..."
                            : customer.isBlocked
                              ? "Unblock"
                              : "Block"}
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {blockUpdateError && (
        <p className="mt-3 text-sm text-red-600">
          Could not update account status: {blockUpdateError.message}
        </p>
      )}

      {/* Pagination */}
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Page <span className="font-semibold text-gray-800">{page}</span>{" "}
          of <span className="font-semibold text-gray-800">{totalPages}</span>
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((prev) => prev - 1)}
            disabled={page === 1 || isPlaceholderData}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <button
            onClick={() => setPage((prev) => prev + 1)}
            disabled={page >= totalPages || isPlaceholderData}
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default Customers;
