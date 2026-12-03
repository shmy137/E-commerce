import { useQuery } from "@tanstack/react-query";

async function getCustomers() {
  const response = await fetch("http://localhost:3000/users");
  if (!response.ok) {
    throw new Error("Failed to fetch customers");
  }
 return response.json();
}
function useCustomer() {
  return useQuery({
    queryKey: ["customers"],
    queryFn: getCustomers,
  });
}
export default useCustomer;
