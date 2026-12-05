import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProducts } from "../services/productService";

function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProducts,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["adminsProducts"],
      });
    },
  });
}

export default useUpdateProduct;