import { useQuery } from "@tanstack/react-query";

async function getCustomers(page, limit) {
  const response = await fetch("http://localhost:3000/users");

  if (!response.ok) {
    throw new Error("Failed to fetch customers");
  }

  const users = await response.json();

  const newestFirst = users.sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const pages = Math.ceil(newestFirst.length / limit);
  const start = (page - 1) * limit;

  return {
    data: newestFirst.slice(start, start + limit),
    pages,
  };
}

function useCustomer(page, limit) {
  return useQuery({
    queryKey: ["customers", page, limit],
    queryFn: () => getCustomers(page, limit),
    placeholderData: (previousData) => previousData,
  });
}

export default useCustomer;
