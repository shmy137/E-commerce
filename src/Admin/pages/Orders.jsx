
import React, { useState } from "react";
import useAdminOrder from "../hooks/useOrder";

function Orders() {
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Pagination
  const [page, setPage] = useState(1);
  const limit = 5;

  const {
    data,
    isLoading,
    error,
    isPlaceholderData,
  } = useAdminOrder(page, limit);

  const orders = data?.data || [];
  const totalPages = data?.pages || 1;

  if (isLoading) return <p>Loading orders...</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Orders</h2>

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-3">Order ID</th>
            <th className="border p-3">User Name</th>
            <th className="border p-3">Total Items</th>
            <th className="border p-3">Price</th>
            <th className="border p-3">Status</th>
            <th className="border p-3">Details</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => {
            const totalProducts =
              order.items?.reduce(
                (total, item) => total + item.quantity,
                0
              ) || 0;

            return (
              <tr key={order.id}>
                <td className="border p-3">{order.id}</td>

                <td className="border p-3">
                  {order.userName}
                  <br />
                  <span className="text-xs text-gray-500">
                    {order.userId}
                  </span>
                </td>

                <td className="border p-3">{totalProducts}</td>

                <td className="border p-3">₹{order.total}</td>

                <td className="border p-3">{order.status}</td>

                <td className="border p-3">
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="hover:text-accent"
                  >
                    View Details
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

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

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-xl bg-white p-6 shadow-2xl">

            <div className="flex justify-between items-center">
              <h2 className="flex-1">Order Details</h2>

              <button
                onClick={() => setSelectedOrder(null)}
                className="text-xl hover:text-red-500"
              >
                ✕
              </button>
            </div>

            <div className="mb-5 space-y-2">
              <h3 className="font-semibold">
                Customer Information
              </h3>

              <p>Name: {selectedOrder.userName}</p>
              <p>User ID: {selectedOrder.userId}</p>
              <p>Phone: {selectedOrder.phone}</p>
              <p>Address: {selectedOrder.address}</p>
            </div>

            <h3 className="mb-3 font-semibold">
              Ordered Products
            </h3>

            <div className="space-y-3">
              {selectedOrder.items?.map((item, index) => (
                <div
                  key={`${item.id}-${item.size}-${index}`}
                  className="flex items-center gap-4 border-b pb-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 rounded object-cover"
                  />

                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>

                    <p className="text-sm text-gray-500">
                      Size: {item.size}
                    </p>

                    <p className="text-sm text-gray-500">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold">
                    ₹{item.price}
                  </p>
                </div>
              ))}

              <div className="mt-5 space-y-2 pt-4">
                <p>
                  Total Items:{" "}
                  {selectedOrder.items?.reduce(
                    (total, item) => total + item.quantity,
                    0
                  ) || 0}
                </p>

                <p className="text-lg font-bold">
                  Total Amount: ₹{selectedOrder.total}
                </p>

                <p>Status: {selectedOrder.status}</p>

                <p className="text-sm text-gray-500">
                  Order Date:{" "}
                  {new Date(
                    selectedOrder.orderDate
                  ).toLocaleString("en-IN")}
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
