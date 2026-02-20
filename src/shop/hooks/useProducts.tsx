import { useQuery } from "@tanstack/react-query";
import { getProductsAction } from "../actions/get-products.action";
import { useParams, useSearchParams } from "react-router";
import { parsePriceRange } from "@/lib/utils";

export const useProducts = () => {
  const [searchParams] = useSearchParams();
  const { gender } = useParams();

  const limit = searchParams.get("limit") || "10";
  const page = searchParams.get("page") || "1";
  const sizes = searchParams.getAll("sizes") || undefined;
  const query = searchParams.get("query") || undefined;

  const offset = (Number(page) - 1) * Number(limit);

  const price = searchParams.get("price") || null;
  const { minPrice, maxPrice } = parsePriceRange(price);

  return useQuery({
    queryKey: [
      "products",
      {
        limit,
        page,
        sizes,
        gender,
        minPrice,
        maxPrice,
        query,
      },
    ],
    queryFn: () =>
      getProductsAction({
        limit: isNaN(Number(limit)) ? 10 : Number(limit),
        offset: isNaN(offset) ? 0 : offset,
        gender,
        sizes: sizes.length > 0 ? sizes[0] : undefined,
        minPrice,
        maxPrice,
        query,
      }),
  });
};
