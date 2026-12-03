import { useQuery } from "@tanstack/react-query";

async function getOders() {
  const response = await fetch("http://localhost:3000/orders");
  if (!response.ok) {
    throw new Error("Failed to fetch orders");
  }
  return response.json();
}

function useOrder() {
  return useQuery({
    queryKey: ["orders"],
    queryFn: getOders,
  });
}
export default useOrder;
