
import { useQuery } from "@tanstack/react-query";

async function getOrders(page, limit, search = "") {
  const response = await fetch(
    "http://localhost:3000/orders?_sort=-orderDate"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch orders");
  }

  const result = await response.json();

  const query = search.trim().toLowerCase();

  const filteredOrders = result.filter(
    (order) =>
      String(order.id).toLowerCase().includes(query) ||
      String(order.userId).toLowerCase().includes(query) ||
      String(order.userName).toLowerCase().includes(query)
  );

  const start = (page - 1) * limit;

  return {
    data: filteredOrders.slice(start, start + limit),
    hasNextPage: start + limit < filteredOrders.length,
  };
}

function useOrder(page, limit, search = "") {
  return useQuery({
    queryKey: ["orders", page, limit, search],
    queryFn: () => getOrders(page, limit, search),
    placeholderData: (previousData) => previousData,
  });
}

export default useOrder;
