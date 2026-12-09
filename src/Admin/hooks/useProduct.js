import { useQuery } from "@tanstack/react-query";

async function getProducts(page, limit, search) {
  const searchParam = search.trim()
    ? `&name:contains=${encodeURIComponent(search.trim())}`
    : "";
  const response = await fetch(
    `http://localhost:3000/shoes?_page=${page}&_per_page=${limit}${searchParam}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

function useProduct(page, limit, search = "") {
  return useQuery({
    queryKey: ["adminsProducts", page, limit, search],
    queryFn: () => getProducts(page, limit, search),
    placeholderData: (previousData) => previousData,
  });
}

export default useProduct;
