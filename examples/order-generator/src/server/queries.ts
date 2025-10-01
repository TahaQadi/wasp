import { prisma } from "@wasp/db";
import type { Query } from "@wasp/queries/types";

export const listClients: Query<void, Array<{ id: string; name: string; email: string }>> = async () => {
  return prisma.client.findMany({ select: { id: true, name: true, email: true } });
};

export const listContracts: Query<{ clientId?: string }, any[]> = async (args) => {
  return prisma.contract.findMany({
    where: args.clientId ? { clientId: args.clientId } : undefined,
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });
};

export const getContract: Query<{ id: string }, any> = async (args) => {
  return prisma.contract.findUnique({ where: { id: args.id }, include: { items: true, client: true } });
};

export const listOrders: Query<{ clientId?: string }, any[]> = async (args) => {
  return prisma.order.findMany({
    where: args.clientId ? { clientId: args.clientId } : undefined,
    include: { items: { include: { contractItem: true } }, client: true, contract: true },
    orderBy: { placedAt: "desc" },
  });
};
