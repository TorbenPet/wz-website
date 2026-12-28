import { useQuery } from "@tanstack/react-query";
import { apiUrl } from "@/lib/routes";
import type { Address } from "@/lib/types/address.types";
import type { Coworker } from "@/lib/types/user";

export type CoworkerListItem = Pick<Coworker, "id" | "isActive"> & {
  address: Pick<Address, "name" | "email" | "phoneNumber"> | null;
};

export const useCoworkerList = () =>
  useQuery<CoworkerListItem[]>({
    queryKey: ["coworker", "list"],
    queryFn: async () => {
      const response = await fetch(apiUrl("/coworker/all"), {
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Die Mitarbeiter konnten nicht geladen werden.");
      }
      return response.json();
    },
  });