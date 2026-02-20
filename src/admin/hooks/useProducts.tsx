import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getProductById } from "../actions/get-product-by-id.action";
import type { Product } from "@/interfaces/product.interface";
import { createUpdateProductAction } from "../actions/create-update-product.action";

export const useProduct = (id: string) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id),
    retry: false,
    staleTime: 5 * 60 * 1000, // 10 minutes
  });

  //TODO: MUTATION
  const mutation = useMutation({
    mutationFn: createUpdateProductAction,
    onSuccess: (product: Product) => {
      //invalidar cache
      // actualizar queryData
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.setQueryData(["product", product.id], product);
    },
  });

  return {
    ...query,
    mutation,
  };
};
