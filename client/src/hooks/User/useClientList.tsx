import { Client } from "@/lib/types/user";
import { apiUrl } from "@/lib/routes";
import { useQuery } from "@tanstack/react-query";
import { createSearchParams } from "react-router-dom";

export const useClientList = (options?: {
  page?: number;
  pageSize?: number;
  query?: string;
}) =>
  useQuery<Client[]>({
    queryKey: [
      "client",
      "list",
      options?.query,
      options?.page,
      options?.pageSize,
    ],
    queryFn: async () => {
      const queryParams = createSearchParams();
      if (options) {
        options.page !== undefined &&
          queryParams.append("page", options.page.toString());
        options.pageSize &&
          queryParams.append("pageSize", options.pageSize.toString());
        options.query && queryParams.append("query", options.query);
      }

      const res = await fetch(apiUrl(`/client/all?${queryParams.toString()}`));

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error("Error: " + errorText);
      }

      const data = await res.json();
      return data;
    },
    staleTime: 0, // Always refetch to ensure we have the latest data
    refetchOnMount: true, // Always refetch when component mounts
  });
