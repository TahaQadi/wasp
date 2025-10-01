import type { ListClients, ListContracts, GetContract, ListOrders } from "wasp/server/operations";

export const listClients: ListClients<void, Array<{ id: string; name: string; email: string }>> = async (_args, context) => {
  return context.entities.Client.findMany({ select: { id: true, name: true, email: true } });
};

export const listContracts: ListContracts<{ clientId?: string }, any[]> = async (args, context) => {
  return context.entities.Contract.findMany({
    where: args.clientId ? { clientId: args.clientId } : undefined,
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });
};

export const getContract: GetContract<{ id: string }, any> = async (args, context) => {
  return context.entities.Contract.findUnique({ where: { id: args.id }, include: { items: true, client: true } });
};

export const listOrders: ListOrders<{ clientId?: string }, any[]> = async (args, context) => {
  return context.entities.Order.findMany({
    where: args.clientId ? { clientId: args.clientId } : undefined,
    include: { items: { include: { contractItem: true } }, client: true, contract: true },
    orderBy: { placedAt: "desc" },
  });
};
