export const listClients = async (_args, context) => {
    return context.entities.Client.findMany({ select: { id: true, name: true, email: true } });
};
export const listContracts = async (args, context) => {
    return context.entities.Contract.findMany({
        where: args.clientId ? { clientId: args.clientId } : undefined,
        include: { items: true },
        orderBy: { createdAt: "desc" },
    });
};
export const getContract = async (args, context) => {
    return context.entities.Contract.findUnique({ where: { id: args.id }, include: { items: true, client: true } });
};
export const listOrders = async (args, context) => {
    return context.entities.Order.findMany({
        where: args.clientId ? { clientId: args.clientId } : undefined,
        include: { items: { include: { contractItem: true } }, client: true, contract: true },
        orderBy: { placedAt: "desc" },
    });
};
//# sourceMappingURL=queries.js.map