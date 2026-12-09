import React, { useState } from "react";
import useAdminOrder from "../hooks/useOrder";
import useUpdatedStatus from "../hooks/useUpdatedStatus";
import Search from "../components/Search";

function Orders() {
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const limit = 5;

  const { data, isLoading, error, isPlaceholderData } = useAdminOrder(
    page,
    limit,
    search,
  );

  const useUpdateStatus = useUpdatedStatus();

  const handleStatusChange = (orderId, status) => {
    useUpdateStatus.mutate({
      orderId,
      status,
    });
  };

  const orders = data?.data || [];
  const totalPages = data?.pages || 1;

  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.orderDate) - new Date(a.orderDate),
  );

  if (isLoading) {
    return <p className="p-6 text-gray-500">Loading orders...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error.message}</p>;
  }

  return (
    <div className="min-h-full bg-gray-50 p-6">
      {/* Heading */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Orders</h2>
        <p className="mt-1 text-sm text-gray-500">
          View and manage customer orders.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200">
        <div className=" border-gray-200 px-6 py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-semibold text-gray-800">All Orders</h2>
            <Search
              search={search}
              setSearch={(value) => {
                setSearch(value);
                setPage(1);
              }}
              placeholder="Search order ID or customer..."
            />
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-100 text-gray-600">
                <th className="px-6 py-4 text-left font-semibold">Order ID</th>
                <th className="px-6 py-4 text-left font-semibold">User Name</th>
                <th className="px-6 py-4 text-center font-semibold">
                  Total Items
                </th>
                <th className="px-6 py-4 text-right font-semibold">Price</th>
                <th className="px-6 py-4 text-center font-semibold">Status</th>
                <th className="px-6 py-4 text-center font-semibold">Details</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {sortedOrders.length > 0 ? (
                sortedOrders.map((order) => {
                  const totalProducts =
                    order.items?.reduce(
                      (total, item) => total + Number(item.quantity || 0),
                      0,
                    ) || 0;

                  return (
                    <tr
                      key={order.id}
                      className="transition-colors hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 font-medium text-gray-700">
                        #{order.id}
                      </td>

                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-800">
                          {order.userName}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          ID: {order.userId}
                        </p>
                      </td>

                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                          {totalProducts}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-right font-semibold text-gray-800">
                        ₹{Number(order.total || 0).toLocaleString("en-IN")}
                      </td>
                      {/* 
                        // <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          order.status?.toLowerCase() === "delivered"
                              ? "bg-green-50 text-green-600"
                              : order.status?.toLowerCase() === "cancelled"
                              ? "bg-red-50 text-red-600"
                                : order.status?.toLowerCase() === "pending"
                                  ? "bg-yellow-50 text-yellow-700"
                                  : "bg-blue-50 text-blue-600"
                          }`}
                          >
                          {order.status}
                          // </span>*/}
                      <td className="px-6 py-4 text-center">
                        <select
                          value={order.status?.toLowerCase() || "Pending"}
                          onChange={(e) =>
                            handleStatusChange(order.id, e.target.value)
                          }
                          disabled={useUpdateStatus.isPending}
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold outline-none cursor-pointer border-0 ${
                            order.status?.toLowerCase() === "delivered"
                              ? "bg-green-100 text-green-700"
                              : order.status?.toLowerCase() === "shipped"
                                ? "bg-blue-100 text-blue-700"
                                : order.status?.toLowerCase() === "cancelled"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          <option value="pending">Pending</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>

                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="font-semibold text-blue-600 transition hover:text-blue-800"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Page <span className="font-semibold text-gray-800">{page}</span> of{" "}
          <span className="font-semibold text-gray-800">{totalPages}</span>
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

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Order Details
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Order #{selectedOrder.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg px-3 py-2 text-xl text-gray-500 transition hover:bg-red-50 hover:text-red-500"
              >
                ✕
              </button>
            </div>

            {/* Customer Information */}
            <div className="mb-6 rounded-lg bg-gray-50 p-4">
              <h3 className="mb-3 font-semibold text-gray-800">
                Customer Information
              </h3>

              <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <p className="text-gray-600">
                  Name:{" "}
                  <span className="font-medium text-gray-800">
                    {selectedOrder.userName}
                  </span>
                </p>

                <p className="text-gray-600">
                  User ID:{" "}
                  <span className="font-medium text-gray-800">
                    {selectedOrder.userId}
                  </span>
                </p>

                <p className="text-gray-600">
                  Phone:{" "}
                  <span className="font-medium text-gray-800">
                    {selectedOrder.phone || "N/A"}
                  </span>
                </p>

                <p className="text-gray-600 sm:col-span-2">
                  Address:{" "}
                  <span className="font-medium text-gray-800">
                    {selectedOrder.address || "N/A"}
                  </span>
                </p>
              </div>
            </div>

            {/* Ordered Products */}
            <h3 className="mb-4 font-semibold text-gray-800">
              Ordered Products
            </h3>

            <div className="space-y-4">
              {selectedOrder.items?.map((item, index) => (
                <div
                  key={`${item.id}-${item.size}-${index}`}
                  className="flex items-center gap-4 border-b border-gray-100 pb-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 rounded-lg border border-gray-200 object-cover"
                  />

                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{item.name}</p>

                    <p className="mt-1 text-sm text-gray-500">
                      Size: {item.size}
                    </p>

                    <p className="text-sm text-gray-500">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold text-gray-800">
                    ₹{Number(item.price || 0).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="mt-6 rounded-lg bg-gray-50 p-4">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Total Items</span>
                  <span className="font-semibold text-gray-800">
                    {selectedOrder.items?.reduce(
                      (total, item) => total + Number(item.quantity || 0),
                      0,
                    ) || 0}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Status</span>
                  <span className="font-semibold text-gray-800">
                    {selectedOrder.status}
                  </span>
                </div>

                <div className="flex justify-between border-t border-gray-200 pt-3">
                  <span className="font-semibold text-gray-800">
                    Total Amount
                  </span>
                  <span className="text-lg font-bold text-gray-900">
                    ₹{Number(selectedOrder.total || 0).toLocaleString("en-IN")}
                  </span>
                </div>

                <p className="pt-2 text-xs text-gray-500">
                  Order Date:{" "}
                  {new Date(selectedOrder.orderDate).toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
