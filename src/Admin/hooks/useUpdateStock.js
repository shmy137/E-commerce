import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProductStock } from "../services/productService";

function useUpdateStock() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProductStock,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });
}

export default useUpdateStock;