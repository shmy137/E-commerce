import React from "react";
import useCustomer from "../hooks/useCustomer";
import useOrder from "../hooks/useOrder";

function Customers() {
  const {
    data: customers = [],
    isLoading: customerLoading,
    error: customerError,
  } = useCustomer();
  const {
    data: orders = [],
    isLoading: orderLoading,
    error: orderError,
  } = useOrder();



  if (customerLoading || orderLoading) return <p>Loading.....</p>;

  if (customerError || orderError) return <p>{error.message}</p>;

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
                Total order
              </th>
              <th className="border border-gray-300 p-3 text-left">
                Total spent
              </th>
            </tr>
          </thead>

          <tbody>
            {customers.map((customer) => {
              const customerOrder = orders.filter(
                (order) => customer.id === order.userId,
              );

              const totalSpent = customerOrder.reduce(
                (sum, order) => sum + Number(order.total || 0),
                0,
              );

              return (
                <tr key={customer.id}>
                  <td className="border border-gray-300 p-3">{customer.id}</td>
                  <td className="border border-gray-300 p-3">{customer.name}</td>
                  <td className="border border-gray-300 p-3">{customer.email}</td>
                  <td className="border border-gray-300 p-3">{customer.phone}</td>
                  <td className="border border-gray-300 p-3">
                    {customerOrder.length}
                  </td>
                  <td className="border border-gray-300 p-3">
                    {totalSpent}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Customers;
