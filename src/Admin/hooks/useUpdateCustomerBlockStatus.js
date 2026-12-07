import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCustomerBlockStatus } from "../services/customerService";

function useUpdateCustomerBlockStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCustomerBlockStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
    },
  });
}

export default useUpdateCustomerBlockStatus;
