import { Pest } from "@/lib/types/pest.types";
import { apiUrl } from "@/lib/routes";
import { useQuery } from "@tanstack/react-query";

export const usePestTypes = () =>
  useQuery<Pest[]>({
    queryKey: ["pest", "all"],
    queryFn: async () => {
      const res = await fetch(apiUrl("/pest/all"));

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
