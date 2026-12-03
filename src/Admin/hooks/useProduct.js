import { useQuery } from "@tanstack/react-query";

async function getProducts() {
  const response = await fetch("http://localhost:3000/shoes")
if(!response.ok){
  throw new Error("failed")
}
return  response.json();
}

function useProduct(){
return useQuery({
  queryKey : ["adminsProducts"],
  queryFn: getProducts,
})
}
export default useProduct