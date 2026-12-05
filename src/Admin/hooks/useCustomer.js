import { useQuery } from "@tanstack/react-query";

async function getCustomers(page, limit) {
  const response = await fetch(
    `http://localhost:3000/users?_page=${page}&_per_page=${limit}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch customers");
  }

  return response.json();
}

function useCustomer(page, limit) {
  return useQuery({
    queryKey: ["customers", page, limit],
    queryFn: () => getCustomers(page, limit),
    placeholderData: (previousData) => previousData,
  });
}

export default useCustomer;