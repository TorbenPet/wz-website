import { useQueryClient } from "@tanstack/react-query";

// the app uses alot of hooks to keep data fresh and up to date
// this hook is meant to serve as a hub to provide easier invalidation
// in order to not have to invalidate multiple queries for each action
const useQueryInvalidator = () => {
  const queryClient = useQueryClient();

  // the idea is that there are basic invalidations that invalidate single query hooks
  // and then there are composite invalidations that invalidate multiple queries

  // basic
  const invalidateContractOverview = () => {
    queryClient.invalidateQueries({ queryKey: ["contractOverview"] }, {});
    queryClient.refetchQueries({
      queryKey: ["contractOverview"],
      type: "active",
    });
  };

  // basic
  const invalidateSidebarClients = () => {
    queryClient.invalidateQueries({
      predicate: (query) =>
        Array.isArray(query.queryKey) &&
        query.queryKey[0] === "sidebar" &&
        query.queryKey[1] === "clients",
    });
    queryClient.refetchQueries({
      predicate: (query) =>
        Array.isArray(query.queryKey) &&
        query.queryKey[0] === "sidebar" &&
        query.queryKey[1] === "clients",
      type: "active",
    });
  };

  // basic
  const invalidateSidebarTemplates = () => {
    queryClient.invalidateQueries({
      predicate: (query) =>
        Array.isArray(query.queryKey) &&
        query.queryKey[0] === "sidebar" &&
        query.queryKey[1] === "templates",
    });
    queryClient.refetchQueries({
      predicate: (query) =>
        Array.isArray(query.queryKey) &&
        query.queryKey[0] === "sidebar" &&
        query.queryKey[1] === "templates",
      type: "active",
    });
  };

  // basic
  const invalidateClient = (clientId: number) => {
    queryClient.invalidateQueries({ queryKey: ["client", clientId] });
    queryClient.refetchQueries({
      queryKey: ["client", clientId],
      type: "active",
    });
  };

  // basic
  const invalidateContract = (contractId: number) => {
    queryClient.invalidateQueries({ queryKey: ["contract", contractId] });
    queryClient.refetchQueries({
      queryKey: ["contract", contractId],
      type: "active",
    });
  };

  // basic
  const invalidateContractTemplate = (templateId: number) => {
    queryClient.invalidateQueries({
      queryKey: ["template", templateId],
    });
    queryClient.refetchQueries({
      queryKey: ["template", templateId],
      type: "active",
    });
  };

  // basic
  const invalidateDigiSignSynchro = (contractId: number) => {
    queryClient.invalidateQueries({
      queryKey: ["digisign", contractId],
    });
    queryClient.refetchQueries({
      queryKey: ["digisign" + contractId],
      type: "active",
    });
  };

  // basic
  const invalidateUserPermissions = () => {
    queryClient.invalidateQueries({
      queryKey: ["users"],
    });
    queryClient.refetchQueries({
      queryKey: ["users"],
      type: "active",
    });
  };

  // basic
  const invalidateGroupPermissions = () => {
    queryClient.invalidateQueries({
      queryKey: ["groups"],
    });
    queryClient.refetchQueries({
      queryKey: ["groups"],
      type: "active",
    });
  };

  // composite
  const permissions = () => {
    invalidateUserPermissions();
    invalidateGroupPermissions();
  };

  // composite
  const client = (clientId: number) => {
    invalidateClient(clientId);
    invalidateSidebarClients();
  };

  // composite
  const contract = (contractId: number, clientId: number) => {
    invalidateClient(clientId);
    invalidateContract(contractId);
    invalidateContractOverview();
    invalidateSidebarClients();
  };

  // composite
  const templateOverview = () => {
    invalidateSidebarTemplates();
  };

  // composite
  const contractOverview = () => {
    invalidateContractOverview();
    invalidateSidebarClients();
  };

  return {
    basic: {
      invalidateContractOverview,
      invalidateSidebarClients,
      invalidateSidebarTemplates,
      invalidateClient,
      invalidateContract,
      invalidateContractTemplate,
      invalidateDigiSignSynchro,
      invalidateUserPermissions,
      invalidateGroupPermissions,
    },
    contract,
    client,
    templateOverview,
    contractOverview,
    permissions,
  };
};

export default useQueryInvalidator;
