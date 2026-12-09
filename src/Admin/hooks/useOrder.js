import { useQuery } from "@tanstack/react-query";

async function getOrders(page, limit) {
  const response = await fetch(
    `http://localhost:3000/orders?_sort=-orderDate&_page=${page}&_per_page=${limit}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch orders");
  }

  return response.json();
}

function useOrder(page, limit) {
  return useQuery({
    queryKey: ["orders", page, limit],
    queryFn: () => getOrders(page, limit),
    placeholderData: (previousData) => previousData,
  });
}

export default useOrder;