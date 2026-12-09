import { useQuery } from "@tanstack/react-query";

async function getProducts(page, limit) {
  const response = await fetch(
    `http://localhost:3000/shoes?_page=${page}&_per_page=${limit}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

function useProduct(page, limit) {
  return useQuery({
    queryKey: ["adminsProducts", page, limit],
    queryFn: () => getProducts(page, limit),
    placeholderData: (previousData) => previousData,
  });
}

export default useProduct;