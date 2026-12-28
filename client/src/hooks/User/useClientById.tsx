import { ClientPortal } from "@/lib/types/user";
import { apiUrl } from "@/lib/routes";
import { useQuery } from "@tanstack/react-query";

export const useClientById = (id: number | undefined) =>
  useQuery<ClientPortal>({
    queryKey: ["client", "byId", id],
    enabled: id !== undefined,
    queryFn: async () => {
      if (id === undefined) throw new Error("Client ID is required.");
      const res = await fetch(apiUrl(`/client/id/${id}`));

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
